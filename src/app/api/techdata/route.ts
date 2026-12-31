import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { queryTechdata } from "@/lib/notion";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const resourceSchema = z.enum(["vehicles", "procedures", "sources", "documents"]);

export async function GET(request: NextRequest) {
  const parsed = resourceSchema.safeParse(request.nextUrl.searchParams.get("resource"));
  if (!parsed.success) {
    return NextResponse.json({ error: "Nieprawidłowy moduł TECHDATA." }, { status: 400 });
  }

  if (!process.env.NOTION_API_KEY) {
    return NextResponse.json(
      { error: "Brak NOTION_API_KEY. Dodaj sekret integracji Notion w Vercel i środowisku lokalnym." },
      { status: 503 },
    );
  }

  try {
    const data = await queryTechdata(parsed.data);
    return NextResponse.json(data, {
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch {
    return NextResponse.json(
      { error: "Nie udało się odczytać danych TECHDATA z Notion. Sprawdź token, uprawnienia integracji i konfigurację źródła." },
      { status: 502 },
    );
  }
}
