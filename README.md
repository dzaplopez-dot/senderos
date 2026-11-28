# Senderos 2.0

Aplicación Angular 22 para el Club de Montaña Cumbre (ficción). Permite explorar senderos y refugios, filtrar y ordenar desde la URL, ver detalle con pestañas hijas, guardar favoritos, iniciar sesión, proteger rutas con guards, cargar datos por HTTP y enviar un formulario de contacto con Signal Forms.

Generada con Angular CLI `22.1.8`, sobre Node `v26.0.0` y npm `11.12.1`.

## Requisitos

- Node.js `^22.22.3`, `^24.15.0` o `^26.0.0`.
- npm `11.12.1` o compatible.
- Angular CLI `22.x` incluida en las dependencias del proyecto.

## Puesta en marcha

```bash
npm install
npm start
```

Abre `http://localhost:4200/`. La aplicación se recarga automáticamente al guardar cambios.

## Comandos principales

| Comando | Para qué sirve |
| --- | --- |
| `npm start` | Servidor de desarrollo en `http://localhost:4200/`. |
| `npm test -- --watch=false` | Ejecuta las pruebas con Vitest una sola vez. |
| `npm run build` | Compila y genera `dist/senderos/browser/`. |
| `npm run serve:static` | Sirve el build con respaldo a `index.html` en `http://localhost:8080/`. |
| `npx ng generate component nombre` | Crea un componente con la CLI. |
| `npx ng generate --help` | Lista los esquemas disponibles. |

## Pruebas y compilación

```bash
npm test -- --watch=false
npm run build
```

Estado verificado: 27 archivos de prueba, 39 pruebas en verde y build sin errores. El paquete inicial es de `284.38 kB` raw / `76.41 kB` transfer; el chunk diferido más pesado es `contacto` (`57.68 kB` / `14.89 kB`).

## Despliegue estático

```bash
npm run build
npm run serve:static
```

El script `scripts/serve-static.mjs` devuelve `index.html` para rutas desconocidas, de modo que enlaces como `/senderos/canon-viento` abren la vista correcta y la 404 la pinta Angular.

## Documentación de la entrega

- [CUADERNO.md](CUADERNO.md): respuestas de las 88 sesiones.
- [cuaderno/](cuaderno/): cuaderno por nivel, con mapas conceptuales y bitácora.
- [SEGUIMIENTO.md](SEGUIMIENTO.md): XP, roles, rango y casillas de seguimiento.
- [ENTREGA.md](ENTREGA.md): evidencia, tamaños del build, notas de versión, presentación y autoevaluación SOLO.
- [evidencia/](evidencia/): capturas de la aplicación.

## Estructura

```text
src/app/
  componentes/   Tarjetas e insignias reutilizables.
  datos/         Datos estáticos de senderos y refugios.
  guards/        Guards de sesión, rol, favoritos, beta y salida.
  modelos/       Interfaces y uniones de tipos.
  paginas/       Inicio, listado, detalle con hijas, refugios, login, admin, contacto, 404, etc.
  resolvers/     Resolvers de sendero y refugio.
  servicios/     Catálogo, favoritos, recientes, mochila, sesión, configuración, HTTP.
public/datos/    JSON servido por HTTP para opiniones y refugios.
scripts/         Servidor estático con respaldo a index.html.
```

## Recursos

- [Angular CLI](https://github.com/angular/angular-cli)
- [Documentación de Angular](https://angular.dev/)
- [Vitest](https://vitest.dev/)
