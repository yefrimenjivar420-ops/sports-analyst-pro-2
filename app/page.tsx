"use client";

import { useMemo, useState } from "react";

type Market = "moneyline" | "spread" | "total" | "player";
const pct = (n: number) => `${(n * 100).toFixed(1)}%`;

export default function Home() {
  const [sport, setSport] = useState("NBA");
  const [event, setEvent] = useState("");
  const [market, setMarket] = useState<Market>("moneyline");
  const [selection, setSelection] = useState("");
  const [odds, setOdds] = useState("1.90");
  const [probability, setProbability] = useState("55");
  const [notes, setNotes] = useState("");
  const [matchDate, setMatchDate] = useState(new Date().toISOString().slice(0, 10));
  const [matches, setMatches] = useState<any[]>([]);
  const [loadingMatches, setLoadingMatches] = useState(false);
  const [apiMessage, setApiMessage] = useState("");

  async function loadMatches() {
    setLoadingMatches(true);
    setApiMessage("");
    setMatches([]);
    try {
      const apiSport = sport === "Fútbol" ? "Futbol" : sport;
      if (apiSport !== "NBA" && apiSport !== "Futbol") {
        setApiMessage("La conexión automática gratuita de esta primera etapa cubre NBA y fútbol.");
        return;
      }
      const response = await fetch(`/api/sports/matches?sport=${apiSport}&date=${matchDate}`);
      const payload = await response.json();
      if (!response.ok || !payload.success) {
        setApiMessage(payload.message || "No se pudieron cargar los eventos. Configurá la clave API del servidor.");
        return;
      }
      setMatches(payload.data || []);
      setApiMessage((payload.data || []).length ? `Fuente: ${payload.attribution}. Datos con posible retraso de hasta 15 minutos.` : "La fuente no devolvió eventos para esa fecha.");
    } catch {
      setApiMessage("Error de conexión. Intentá nuevamente.");
    } finally {
      setLoadingMatches(false);
    }
  }

  const result = useMemo(() => {
    const odd = Number(odds);
    const p = Number(probability) / 100;
    if (!Number.isFinite(odd) || odd <= 1 || !Number.isFinite(p) || p <= 0 || p >= 1) return null;
    const implied = 1 / odd;
    const fair = 1 / p;
    const ev = p * odd - 1;
    return { implied, fair, ev, edge: p - implied };
  }, [odds, probability]);

  return (
    <main className="shell">
      <header className="topbar">
        <div className="brand-mark">SA</div>
        <div><strong>SPORTS ANALYST PRO <span>2.0</span></strong><small>Centro de análisis deportivo</small></div>
        <div className="status"><i /> MODO FREE</div>
      </header>

      <section className="hero">
        <p className="eyebrow">ANÁLISIS BASADO EN DATOS</p>
        <h1>Decisiones con método.<br /><em>No con corazonadas.</em></h1>
        <p className="sub">Evalúa eventos, cuotas, probabilidades y riesgo. El sistema no promete resultados ni inventa estadísticas que no estén disponibles.</p>
      </section>

      <section className="grid">
        <article className="panel form-panel">
          <div className="panel-head"><div><p className="eyebrow">01 / EVENTO</p><h2>Configurar análisis</h2></div><span className="step">01</span></div>
          <label>Deporte</label>
          <select value={sport} onChange={e => setSport(e.target.value)}>
            {["NBA", "Fútbol", "NFL", "MLB", "Tenis", "Hockey"].map(x => <option key={x}>{x}</option>)}
          </select>
          <label>Partido o evento</label>
          <input value={event} onChange={e => setEvent(e.target.value)} placeholder="Ej. Boston Celtics vs Miami Heat" />
          <label>Mercado</label>
          <select value={market} onChange={e => setMarket(e.target.value as Market)}>
            <option value="moneyline">Ganador / Moneyline</option>
            <option value="spread">Hándicap</option>
            <option value="total">Total de puntos / goles</option>
            <option value="player">Estadística de jugador</option>
          </select>
          <label>Selección o línea</label>
          <input value={selection} onChange={e => setSelection(e.target.value)} placeholder="Ej. Celtics gana / Más de 18.5 puntos" />
          <div className="two">
            <div><label>Cuota decimal</label><input type="number" min="1.01" step="0.01" value={odds} onChange={e => setOdds(e.target.value)} /></div>
            <div><label>Probabilidad estimada (%)</label><input type="number" min="1" max="99" value={probability} onChange={e => setProbability(e.target.value)} /></div>
          </div>
          <label>Notas / datos disponibles</label>
          <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Lesiones, últimos partidos, localía, descanso, minutos..." rows={3} />
          <p className="hint">En esta primera versión, cuota y probabilidad son ingresadas manualmente. La recopilación automática se incorporará por etapas con fuentes gratuitas verificables.</p>
        </article>

        <article className="panel result-panel">
          <div className="panel-head"><div><p className="eyebrow">02 / EVALUACIÓN</p><h2>Calculadora de valor</h2></div><span className="live-tag">CÁLCULO</span></div>
          {result ? <>
            <div className="metric-main"><span>Valor esperado (EV)</span><strong className={result.ev >= 0 ? "positive" : "negative"}>{result.ev >= 0 ? "+" : ""}{(result.ev * 100).toFixed(2)}%</strong><small>Según la probabilidad que ingresaste</small></div>
            <div className="metrics">
              <div><span>Prob. implícita</span><strong>{pct(result.implied)}</strong></div>
              <div><span>Cuota justa</span><strong>{result.fair.toFixed(2)}</strong></div>
              <div><span>Diferencia</span><strong>{result.edge >= 0 ? "+" : ""}{(result.edge * 100).toFixed(2)} pp</strong></div>
            </div>
            <div className={result.ev > 0 ? "verdict good" : "verdict bad"}>
              <b>{result.ev > 0 ? "EV POSITIVO INDICATIVO" : "SIN VALOR POSITIVO"}</b>
              <p>{result.ev > 0 ? "La estimación ingresada supera la probabilidad implícita. Falta validar la calidad de los datos antes de considerar una apuesta." : "Con estos datos, la cuota no ofrece valor esperado positivo."}</p>
            </div>
          </> : <div className="empty">Ingresá una cuota mayor que 1.00 y una probabilidad entre 1% y 99%.</div>}
          <div className="event-summary"><span>DEPORTE</span><b>{sport}</b><span>EVENTO</span><b>{event || "Pendiente de ingresar"}</b><span>SELECCIÓN</span><b>{selection || "Pendiente de ingresar"}</b><span>NOTAS</span><p>{notes || "Sin notas agregadas."}</p></div>
        </article>
      </section>

      <section className="panel data-panel">
        <div className="panel-head"><div><p className="eyebrow">03 / DATOS AUTOMÁTICOS</p><h2>Calendario y resultados</h2></div><span className="live-tag">FUENTE FREE</span></div>
        <p className="data-copy">Consultá eventos NBA o de fútbol desde la fuente conectada. Esta fuente gratuita no incluye cuotas, lesiones ni estadísticas detalladas de jugadores.</p>
        <div className="data-controls">
          <div><label>Fecha del evento</label><input type="date" value={matchDate} onChange={e => setMatchDate(e.target.value)} /></div>
          <button onClick={loadMatches} disabled={loadingMatches}>{loadingMatches ? "Consultando..." : "Cargar eventos"}</button>
        </div>
        {apiMessage && <p className="api-message">{apiMessage}</p>}
        {matches.length > 0 && <div className="match-list">{matches.map((m, i) => <div className="match-row" key={m.id || i}>
          <div><strong>{m.home_team?.display_name || m.home_team?.name || "Local"}</strong><small>{m.league_name || sport} · {m.start_time || m.start_at || "Hora no disponible"}</small></div>
          <b>{m.home_team?.score ?? "—"} : {m.away_team?.score ?? "—"}</b>
          <div><strong>{m.away_team?.display_name || m.away_team?.name || "Visitante"}</strong><small>{m.status || m.status_code || "Estado no disponible"}</small></div>
        </div>)}</div>}
        <small className="attribution">Data: <a href="https://sportstatsapi.com" target="_blank" rel="noreferrer">SportStatsAPI</a></small>
      </section>

      <section className="panel roadmap">
        <div><p className="eyebrow">03 / DESARROLLO</p><h2>Construcción por etapas</h2><p>Panel y calculadora listos. La primera conexión gratuita de calendario y resultados está preparada; los modelos y mercados avanzados vendrán después.</p></div>
        <div className="roadmap-list"><div><b>01</b><span><strong>Panel y calculadora</strong><small>Base inicial en construcción</small></span><i className="done">●</i></div><div><b>02</b><span><strong>Datos automáticos</strong><small>NBA y fútbol, fuentes free</small></span><i>○</i></div><div><b>03</b><span><strong>Modelos y simulaciones</strong><small>Probabilidades y escenarios</small></span><i>○</i></div><div><b>04</b><span><strong>Seguimiento de apuestas</strong><small>ROI, drawdown y calibración</small></span><i>○</i></div></div>
      </section>
      <footer>SPORTS ANALYST PRO 2.0 · HERRAMIENTA DE ANÁLISIS, NO GARANTÍA DE RESULTADOS.</footer>
    </main>
  );
}