# Senderos 2.0 — entrega final

Proyecto Angular 22 construido en `/Users/carcila/Documents/GitHub/senderos`. Los once niveles quedan integrados en una sola app: proyecto, modelos, componentes, servicios con signals, rutas, parámetros, rutas hijas diferidas, guards, HTTP con resolvers, Signal Forms, pruebas, build y despliegue estático.

## Cómo ejecutarlo

```bash
npm install
npm start             # ng serve, http://localhost:4200
npm test -- --watch=false
npm run build
npm run serve:static  # build estático con respaldo a index.html, http://localhost:8080
```

## Evidencia de verificación

| Comprobación | Resultado |
| --- | --- |
| `ng test --watch=false` | 27 archivos de prueba, 39 pruebas, 0 fallos |
| `ng build` | Compila sin errores; salida en `dist/senderos/browser/` |
| `/senderos/canon-viento` servido directamente | `200 text/html`, respaldo a `index.html` |
| `/xyz` servido directamente | `200 text/html`, la 404 la pinta Angular: «No existe la dirección /xyz.» |
| `/datos/refugios.json` | `200 application/json` |
| Error HTTP 500 simulado | `opiniones.spec.ts` responde 500 y la vista muestra «No se pudieron cargar las opiniones.» |
| Errores TS provocados | `TS2322` y `TS2741` copiados de `npm run build` en `CUADERNO.md` |
| Render real en Chrome headless | Inicio, detalle con refugios HTTP y página 404 verificados en el DOM |

Capturas en `evidencia/`: `inicio.png`, `lista.png`, `detalle.png`, `fotos.png`, `refugios.png`, `contacto.png`, `404.png`. Cuaderno completo de las 88 sesiones en [CUADERNO.md](CUADERNO.md) y plantilla de seguimiento en [SEGUIMIENTO.md](SEGUIMIENTO.md).

## Tabla de tamaños (`ng build`)

| Concepto | Raw size | Transfer |
| --- | --- | --- |
| Initial total | 284.38 kB | 76.41 kB |
| `contacto` (chunk más pesado) | 57.68 kB | 14.89 kB |
| `inicio` | 4.55 kB | 1.72 kB |
| `lista-senderos` | 1.63 kB | 844 bytes |
| `resumen` | 1.49 kB | 757 bytes |
| `opiniones` | 1.48 kB | 713 bytes |
| `refugios` | 1.38 kB | 735 bytes |
| `fotos` | 927 bytes | 927 bytes |

Comparación N7: `fotos` pesa 927 bytes raw / 927 bytes transfer y `opiniones` 1.48 kB raw / 713 bytes transfer; `fotos` es más pequeña en crudo pero más cara en transferencia.

Decisión: ya están diferidas las páginas secundarias, el formulario, el panel de guías, los tab hijos y las rutas de refugios. No se difiere ninguna ruta adicional porque `contacto` es el único chunk grande y ya es diferido; medirlo antes y después no cambiaría el inicial.

## Notas de versión

Senderos publica cinco senderos y dos refugios del club. Cada sendero tiene detalle con resumen, opiniones, plan y fotos; los refugios se sirven desde JSON, se filtran por sendero y muestran estados de carga y error. El acceso distingue socios y guías, la función beta `/mapa-3d` solo existe cuando se activa con `canMatch`, y el formulario de contacto valida con Signal Forms y protege los cambios con `canDeactivate`. Se comprobó con 39 pruebas en verde, build sin errores, enlaces directos con respaldo a `index.html` y una 404 propia de la app.

Registro: 11 commits por nivel (`nivel 01` … `nivel 11`) sobre la app terminada; el primero contiene el código completo y todos los checkpoints compilan.

## Presentación de 5 minutos: el viaje de una URL

- **0:00–0:30** — Lucía pide una app para compartir senderos seguros: Senderos.
- **0:30–1:15** — Mapa de rutas: `''`, `senderos`, `senderos/:id` con hijas, `refugios`, `favoritos`, `guia`, `admin`, `contacto`, `mapa-3d` y `**` al final.
- **1:15–2:15** — Se escribe `/senderos/laguna-condor/fotos`: `provideRouter` elige la ruta, el resolver entrega el sendero, `withComponentInputBinding` lo convierte en input, el outlet anidado pinta la pestaña y `loadComponent` descarga solo `fotos`.
- **2:15–3:00** — Datos y estados: `httpResource` trae refugios y opiniones desde `/datos/`; `hasValue()` evita leer un error y la vista muestra cargando, error y datos.
- **3:00–3:45** — Seguridad y experiencia: `sesionGuard` y `guiaGuard` redirigen con `UrlTree`, `betaGuard` usa `canMatch` para que la ruta no exista sin la beta, y `canDeactivate` evita perder el formulario.
- **3:45–4:30** — Evidencia: 39 pruebas, `RouterTestingHarness` para navegación real, `HttpTestingController` para las respuestas 200 y 500, tabla de build y chunk más pesado señalado.
- **4:30–5:00** — Cierre: enlace directo compartido abre la página correcta gracias al respaldo a `index.html`; la 404 es de la app.

## Autoevaluación SOLO (rúbrica G18)

| Criterio | Nivel alcanzado | Justificación |
| --- | --- | --- |
| Mapa de rutas | Relacional | Orden, hijas, comodín al final, títulos y redirección; se propone seguir diferiendo rutas nuevas. |
| Datos y estados | Relacional | HTTP con `hasValue()`, tres estados en vista y pruebas de respuesta y error 500. |
| Seguridad y experiencia | Relacional | Guards con redirección y títulos coherentes; se explica el límite de `canMatch` frente a `canActivate`. |
| Evidencia | Relacional | Pruebas de navegación y HTTP (200 y 500), comparación de chunks, errores TS provocados, tabla de build y comprobación del servidor estático. |

**Lo que más me enorgullece:** la pestaña `fotos` se descarga bajo demanda y el mismo enlace funciona en desarrollo y en el build estático.

**Lo que haría distinto:** automatizar la captura de pantalla dentro del pipeline de pruebas y añadir una prueba end-to-end del formulario en navegador real.
