# SPORTS ANALYST PRO 2.0

Plataforma web en español para análisis estadístico y evaluación de mercados deportivos.

## Principios
- Presupuesto de APIs: US$0/mes.
- No inventar lesiones, cuotas, estadísticas ni mercados no disponibles.
- Mostrar fuente, fecha de actualización y datos faltantes.
- Ningún cálculo garantiza resultados.

## Tecnologías
- Next.js, React y TypeScript.
- Rutas API del servidor para proteger claves.
- Modelos estadísticos y simulaciones en fases posteriores.

## Estado
- [x] Panel adaptable y calculadora de probabilidad, cuota justa y EV.
- [x] Conector de calendario/resultados NBA y fútbol preparado.
- [ ] Modelos específicos, simulaciones y comparador de líneas.
- [ ] Seguimiento de apuestas, ROI, drawdown y calibración.

## Configuración de la fuente gratuita
1. Crear una cuenta gratuita en https://account.sportstatsapi.com/
2. Copiar la clave API privada.
3. En el hosting, agregar la variable de entorno `SPORTSTATS_KEY` con esa clave.
4. Nunca publicar la clave en el navegador ni subirla a GitHub.
5. Consultar NBA o fútbol desde el panel.

La fuente gratuita tiene límites y restricciones: 100 consultas/día hasta el 31-12-2026 y 30/día desde el 01-01-2027, máximo 5 por minuto. Desde enero de 2027 limita el rango a tres días atrás y tres adelante, y no incluye marcadores en vivo. Datos con retraso de hasta 15 minutos; uso no comercial y atribución visible.

No incluye cuotas, lesiones, box scores ni estadísticas detalladas de jugadores en el plan gratuito. Ver `docs/FUENTES-GRATUITAS.md`.

## Ejecutar
```bash
npm install
npm run dev
``
Abrir http://localhost:3000.
