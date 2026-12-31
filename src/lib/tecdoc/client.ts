import { z } from "zod";

const id = z.coerce.number().int().positive();
const yearMonth = z.object({ year: z.number().int().optional(), month: z.number().int().optional() }).passthrough();
const envelope = z.object({ code: z.number().optional(), error: z.boolean().optional(), msg: z.string().optional() }).passthrough();

export class TecdocApiError extends Error {
  constructor(message: string, readonly code?: number, readonly status?: number) {
    super(message);
    this.name = "TecdocApiError";
  }
}

function config() {
  const base = process.env.TECDOC_API_BASE_URL;
  const apiId = process.env.TECDOC_API_ID;
  const apiKey = process.env.TECDOC_API_KEY;
  if (!base || !apiId || !apiKey) throw new TecdocApiError("Set TECDOC_API_BASE_URL, TECDOC_API_ID and TECDOC_API_KEY.");
  const url = new URL(base);
  if (url.protocol !== "https:") throw new TecdocApiError("TecDoc base URL must use HTTPS.");
  return { url, apiId, apiKey };
}

async function get<T>(path: string, params: Record<string, string | number | undefined>, schema: z.ZodType<T>, listKey?: string): Promise<T | T[]> {
  const cfg = config();
  const base = cfg.url.href.endsWith("/") ? cfg.url : new URL(cfg.url.href + "/");
  const url = new URL(path, base);
  url.searchParams.set("apiId", cfg.apiId);
  url.searchParams.set("apiKey", cfg.apiKey);
  for (const [key, value] of Object.entries(params)) if (value !== undefined) url.searchParams.set(key, String(value));

  const response = await fetch(url, { headers: { Accept: "application/json" }, cache: "no-store", signal: AbortSignal.timeout(12_000) });
  if (!response.ok) throw new TecdocApiError(`TecDoc HTTP ${response.status}`, undefined, response.status);
  const raw: unknown = await response.json();
  const status = envelope.safeParse(raw);
  if (status.success && status.data.error) {
    const code = status.data.code;
    const message = code === 402 ? "TecDoc access is unpaid or disabled." : code === 423 ? "TecDoc request limit exhausted." : status.data.msg ?? "TecDoc API error.";
    throw new TecdocApiError(message, code);
  }
  if (listKey) {
    const result = z.object({ [listKey]: z.array(schema) }).passthrough().safeParse(raw);
    if (!result.success) throw new TecdocApiError(`Unexpected TecDoc response: ${path}`);
    return result.data[listKey] as T[];
  }
  const key = path === "brand-info/" ? "Brand" : "Part";
  const result = z.object({ [key]: schema }).passthrough().safeParse(raw);
  if (!result.success) throw new TecdocApiError(`Unexpected TecDoc response: ${path}`);
  return result.data[key] as T;
}

const vehicleType = z.object({ vehiclesTypeId: id, vehiclesTypeName: z.string() }).passthrough();
const brand = z.object({ brandId: id, brandName: z.string(), image: z.string().optional() }).passthrough();
const model = z.object({ modelId: id, modelName: z.string(), constrFrom: yearMonth.optional(), constrTo: yearMonth.optional(), image: z.string().optional() }).passthrough();
const vehicle = z.object({
  vehicleId: id, vehicleName: z.string().optional(), firstCountry: z.string().optional(),
  constrFrom: yearMonth.optional(), constrTo: yearMonth.optional(),
  powerHp: z.string().optional(), powerKw: z.string().optional(),
  cylinderCapacityCcm: z.number().optional(), cylinderCapacityLiter: z.number().optional(),
  constructionType: z.string().optional(), fuelType: z.string().optional(),
  fuelTypeProcess: z.string().optional(), impulsionType: z.string().optional(),
  motorType: z.string().optional(), motorCode: z.string().optional(),
}).passthrough();
const shortcut = z.object({ shortCutId: id, shortCutName: z.string() }).passthrough();
const group = z.object({ groupId: id, groupName: z.string(), hasChilds: z.boolean().optional(), parentGroupId: z.number().nullable().optional() }).passthrough();
const part = z.object({ partId: id, partName: z.string().optional(), partArticle: z.string().optional(), brandName: z.string().optional(), brandId: z.number().optional(), nodeId: z.number().optional(), partLinkId: z.number().optional() }).passthrough();
const partDetail = z.object({
  partId: id, photo: z.unknown().optional(), images: z.unknown().optional(), partProperty: z.unknown().optional(),
  partInfo: z.unknown().optional(), oem: z.array(z.object({ brandName: z.string().optional(), article: z.string().optional() })).optional(),
  eanNumber: z.array(z.string()).optional(),
}).passthrough();

export const tecdoc = {
  vehicleTypes: () => get("vehiclestypes/", {}, vehicleType, "VehiclesTypes"),
  brands: (vehiclesTypeId?: number) => get("brands/", { vehiclesTypeId }, brand, "Brands"),
  brandInfo: (vehiclesTypeId: number, brandId: number) => get("brand-info/", { vehiclesTypeId, brandId }, brand),
  years: (vehiclesTypeId: number, brandId: number) => get("years/", { vehiclesTypeId, brandId }, z.number().int(), "Years"),
  models: (vehiclesTypeId: number, brandId: number) => get("models/", { vehiclesTypeId, brandId }, model, "Models"),
  vehicles: (vehiclesTypeId: number, brandId: number, year: number) => get("vehicles/", { vehiclesTypeId, brandId, year }, vehicle, "Vehicles"),
  shortcuts: (vehiclesTypeId: number, vehicleId: number) => get("shortcuts/", { vehiclesTypeId, vehicleId }, shortcut, "ShortCut"),
  groups: (vehiclesTypeId: number, vehicleId: number, shortCutId?: number) => get("groups/", { vehiclesTypeId, vehicleId, shortCutId }, group, "Groups"),
  parts: (vehiclesTypeId: number, brandId: number, modelId: number, vehicleId: number, groupId: number) =>
    get("parts/", { vehiclesTypeId, brandId, modelId, vehicleId, groupId }, part, "Parts"),
  part: (vehiclesTypeId: number, brandId: number, modelId: number, vehicleId: number, partId: number, partLinkId?: number) =>
    get("part/", { vehiclesTypeId, brandId, modelId, vehicleId, partId, partLinkId }, partDetail),
};
