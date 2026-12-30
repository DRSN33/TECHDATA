import { Client } from "@notionhq/client";

let client: Client | undefined;

export type TechdataResource = "vehicles" | "procedures" | "sources" | "documents";

const ENV_KEYS: Record<TechdataResource, string> = {
  vehicles: "NOTION_VEHICLES_DATA_SOURCE_ID",
  procedures: "NOTION_PROCEDURES_DATA_SOURCE_ID",
  sources: "NOTION_SOURCES_DATA_SOURCE_ID",
  documents: "NOTION_DOCUMENTS_DATA_SOURCE_ID",
};

export function getNotionClient(): Client {
  const auth = process.env.NOTION_API_KEY;
  if (!auth) throw new Error("NOTION_API_KEY is not configured");
  client ??= new Client({ auth, notionVersion: "2026-12-01" });
  return client;
}

export function getDataSourceId(resource: TechdataResource): string {
  const key = ENV_KEYS[resource];
  const value = process.env[key];
  if (!value) throw new Error(`${key} is not configured`);
  return value;
}

function readValue(property: Record<string, unknown>): string | number | boolean | null {
  const type = String(property.type ?? "");
  const raw = property[type];
  if (type === "title" || type === "rich_text") {
    if (!Array.isArray(raw)) return "";
    return raw.map((part) => typeof part === "object" && part !== null && "plain_text" in part ? String(part.plain_text) : "").join("");
  }
  if (type === "select" || type === "status") {
    if (typeof raw === "object" && raw !== null && "name" in raw) return String(raw.name);
    return null;
  }
  if (type === "number") return typeof raw === "number" ? raw : null;
  if (type === "checkbox") return raw === true;
  if (type === "url" || type === "email" || type === "phone_number") return typeof raw === "string" ? raw : null;
  if (type === "date") {
    if (typeof raw === "object" && raw !== null && "start" in raw) return String(raw.start);
    return null;
  }
  if (type === "unique_id") {
    if (typeof raw === "object" && raw !== null && "number" in raw) return String(raw.number);
    return null;
  }
  return null;
}

export function normalizePage(page: Record<string, unknown>) {
  const properties = (page.properties ?? {}) as Record<string, Record<string, unknown>>;
  const values = Object.fromEntries(
    Object.entries(properties).map(([name, property]) => [name, readValue(property)]),
  );
  const titleProperty = Object.values(properties).find((property) => property.type === "title");
  const title = titleProperty ? String(readValue(titleProperty) ?? "") : "Bez nazwy";
  return {
    id: String(page.id ?? ""),
    url: String(page.url ?? ""),
    title,
    properties: values,
  };
}

export async function queryTechdata(resource: TechdataResource) {
  const notion = getNotionClient();
  const response = await notion.dataSources.query({
    data_source_id: getDataSourceId(resource),
    page_size: 50,
  });
  return {
    results: response.results.map((page) => normalizePage(page as unknown as Record<string, unknown>)),
    hasMore: response.has_more,
    nextCursor: response.next_cursor,
  };
}
