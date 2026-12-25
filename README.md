# SPORTS ANALYST PRO 2.0

Panel inicial en español para consultar calendario y resultados de NBA y fútbol mediante SportStatsAPI.

## Requisitos
- Node.js 20+
- Clave SportStatsAPI gratuita (uso no comercial)

## Variable secreta
Configura `SPORTSTATS_KEY` en las variables de entorno del hosting. Nunca agregues la clave real a GitHub ni al frontend. Usa `.env.example` como referencia.

## Desarrollo local
```bash
npm install
cp .env.example .env.local
# Edita .env.local y coloca tu clave privada
npm run dev
```

## Funcionalidad actual
- `/api/events?sport=basketball&date=AAAA-MM-DD` para NBA.
- `/api/events?sport=soccer&date=AAAA-MM-DD` para fútbol.
- La clave se envía únicamente desde el servidor.

## Límites
El plan gratuito es para proyectos no comerciales y requiere atribución visible. No incluye cuotas de apuestas, lesiones ni estadísticas avanzadas de jugadores. La aplicación todavía no genera pronósticos ni recomienda apuestas.

Fuente: https://sportstatsapi.com/docs/quickstart/
