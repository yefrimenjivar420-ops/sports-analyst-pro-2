import { NextRequest, NextResponse } from "next/server";

const BASE = "https://api.sportstatsapi.com/api/v1";
const SPORT_PATHS: Record<string, string> = { NBA: "basketball", Futbol: "soccer" };

export async function GET(request: NextRequest) {
  const key = process.env.SPORTSTATS_KEY;
  if (!key) return NextResponse.json({ success: false, code: "MISSING_API_KEY", message: "Falta configurar SPORTSTATS_KEY en las variables de entorno.", setupUrl: "https://account.sportstatsapi.com/" }, { status: 503 });
  const sport = request.nextUrl.searchParams.get("sport") || "NBA";
  const date = request.nextUrl.searchParams.get("date");
  const path = SPORT_PATHS[sport];
  if (!path) return NextResponse.json({ success: false, message: "Deporte no habilitado en esta conexión." }, { status: 400 });
  if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) return NextResponse.json({ success: false, message: "Fecha inválida. Usa AAAA-MM-DD." }, { status: 400 });

  const url = new URL(`${BASE}/${path}/matches`);
  url.searchParams.set("limit", "100");
  if (date) url.searchParams.set("date", date);
  try {
    const response = await fetch(url, { headers: { Authorization: `Bearer ${key}`, Accept: "application/json" }, next: { revalidate: 300 } });
    const payload = await response.json();
    if (!response.ok) return NextResponse.json({ success: false, code: payload?.error?.code || "UPSTREAM_ERROR", message: payload?.error?.message || "La fuente deportiva rechazó la consulta.", status: response.status }, { status: response.status });
    return NextResponse.json({
      success: true, sport, source: "SportStatsAPI", attribution: "Data: SportStatsAPI",
      retrievedAt: new Date().toISOString(), dataDelay: "Hasta 15 minutos según el plan gratuito",
      limitations: ["Sin cuotas de apuestas", "Sin lesiones", "Sin estadísticas detalladas de jugadores ni box scores en el plan gratuito"],
      data: payload.data || [], meta: payload.meta || {}
    }, { headers: { "Cache-Control": "s-maxage=300, stale-while-revalidate=600" } });
  } catch {
    return NextResponse.json({ success: false, code: "NETWORK_ERROR", message: "No se pudo contactar la fuente deportiva." }, { status: 502 });
  }
}
