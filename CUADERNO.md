# Cuaderno del taller — Rutas en Angular 22 / Senderos 2.0

Respuestas escritas con mis palabras para las 88 sesiones (11 niveles × 8 sesiones), con definiciones, síntesis, analogías, predicciones antes de ejecutar, análisis de datos con fuente, retos, evaluación, mapa conceptual y bitácora por nivel.

| Nivel | Tema | Archivo |
| --- | --- | --- |
| N01 | Crear el proyecto | [N01.md](cuaderno/N01.md) |
| N02 | Tipos e interfaces | [N02.md](cuaderno/N02.md) |
| N03 | Componentes reutilizables | [N03.md](cuaderno/N03.md) |
| N04 | Servicios con signals | [N04.md](cuaderno/N04.md) |
| N05 | Rutas básicas y 404 | [N05.md](cuaderno/N05.md) |
| N06 | Parámetros y consultas | [N06.md](cuaderno/N06.md) |
| N07 | Rutas hijas y carga diferida | [N07.md](cuaderno/N07.md) |
| N08 | Guards y acceso | [N08.md](cuaderno/N08.md) |
| N09 | HTTP y resolvers | [N09.md](cuaderno/N09.md) |
| N10 | Signal Forms | [N10.md](cuaderno/N10.md) |
| N11 | Pruebas y publicación | [N11.md](cuaderno/N11.md) |

## Evidencias añadidas para el cumplimiento total

- **N02:** errores reales copiados de `npm run build` con `src/app/n2-errores-temporales.ts` (archivo borrado después): `TS2322: Type 'string' is not assignable to type 'number'.` y `TS2741: Property 'senderoId' is missing in type '{ id: string; nombre: string; capacidad: number; tieneAgua: true; servicios: never[]; }' but required in type 'Refugio'.`
- **N07:** comparación de chunks: `fotos` = 927 bytes raw / 927 bytes transfer; `opiniones` = 1.48 kB raw / 713 bytes transfer.
- **N09:** prueba con respuesta HTTP 500 en `opiniones.spec.ts` y 404 provocada en `/xyz`: `200 text/html; charset=utf-8` del servidor y `No existe la dirección /xyz.` pintada por Angular.
- **Verificación final:** `npm test -- --watch=false` → 27 archivos, 39 pruebas, 0 fallos; `npm run build` → correcto.

Los commits por nivel son un registro retrospectivo sobre la app terminada: el primer commit contiene el código completo y compila; los siguientes añaden el cuaderno de cada nivel. Así cada checkpoint se puede verificar con `npm test -- --watch=false` y `npm run build`.

## Material de presentación

- Plantilla de seguimiento (XP, roles, rango y casillas de las 88 sesiones): [SEGUIMIENTO.md](SEGUIMIENTO.md).
- Guion de 5 minutos y autoevaluación SOLO: [ENTREGA.md](ENTREGA.md).
- Capturas: [evidencia/](evidencia/).
