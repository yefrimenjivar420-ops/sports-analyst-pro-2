import { NextRequest, NextResponse } from "next/server";

const SPORTS: Record<string, string> = { basketball: "basketball", soccer: "soccer" };
export async function GET(request: NextRequest) {
  const key = process.env.SPORTSTATS_KEY;
  if (!key) return NextResponse.json({ error: "Falta configurar SPORTSTATS_KEY en las variables secretas del hosting." }, { status: 503 });
  const sportInput = request.nextUrl.searchParams.get("sport") ?? "basketball";
  const sport = SPORTS[sportInput];
  if (!sport) return NextResponse.json({ error: "Deporte no admitido. Usa basketball o soccer." }, { status: 400 });
  const date = request.nextUrl.searchParams.get("date") ?? new Date().toISOString().slice(0, 10);
  if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(date)) return NextResponse.json({ error: "Fecha inválida. Usa AAAA-MM-DD." }, { status: 400 });
  const url = new URL(`https://api.sportstatsapi.com/api/v1/${sport}/matches`);
  url.searchParams.set("date", date);
  if (sport === "basketball") url.searchParams.set("league_id", "l1jy");
  try {
    const response = await fetch(url, { headers: { Authorization: `Bearer ${key}`, Accept: "application/json" }, next: { revalidate: 60 } });
    const payload = await response.json();
    if (!response.ok) return NextResponse.json({ error: payload?.message ?? payload?.error ?? `SportStatsAPI respondió ${response.status}`, code: payload?.code }, { status: response.status });
    return NextResponse.json({ ...payload, sport, requestedDate: date, source: "SportStatsAPI", attribution: "Data: SportStatsAPI" });
  } catch {
    return NextResponse.json({ error: "No se pudo conectar con SportStatsAPI. Intenta más tarde." }, { status: 502 });
  }
}
