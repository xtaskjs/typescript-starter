<p align="center">
  <a href="https://xtaskjs.io/"><img src="https://raw.githubusercontent.com/xtaskjs/xtask/main/docs/assets/xtask-mark.svg" width="72" height="72" alt="Logotipo de xTaskJS"></a>
</p>

<h1 align="center">xTaskJS TypeScript Starter</h1>

<p align="center">Plantilla para crear una aplicación TypeScript con xTaskJS y Express.</p>

<p align="center">
  <a href="#inicio-rápido">Inicio rápido</a> ·
  <a href="https://xtaskjs.io/documentation">Documentación</a> ·
  <a href="https://github.com/xtaskjs/xtask/releases">Releases</a>
</p>

## Qué incluye

Una página de inicio en `/` y una ruta de salud en `/health`. La plantilla muestra cómo conectar un controlador, un servicio con inyección de dependencias, una vista HTML y archivos estáticos. Incluye pruebas unitarias, pruebas HTTP y una compilación de producción en `dist/`. No necesita Docker ni una base de datos para arrancar.

## Inicio rápido

Usa **Node.js 22** y **pnpm 10.0.0**, la versión fijada en `package.json`. En Windows, ejecuta los ejemplos de terminal desde WSL.

```bash
git clone https://github.com/xtaskjs/typescript-starter.git mi-app
cd mi-app
pnpm install --frozen-lockfile
pnpm start
```

Abre [http://127.0.0.1:3000](http://127.0.0.1:3000) o comprueba el arranque en otra terminal:

```bash
curl -fsS http://127.0.0.1:3000/health
```

Si ya tienes instalado el [CLI de xTaskJS](https://xtaskjs.io/documentation/cli), puedes generar el proyecto con `xtask create mi-app` en lugar de clonar este repositorio.

## Desarrollo y producción

```bash
pnpm start                      # Arranque normal
pnpm dev                        # Reinicio al editar los archivos observados en main.ts y src/
pnpm build                      # Compila TypeScript y copia vistas y assets a dist/
NODE_ENV=production pnpm run start:prod  # Compila y ejecuta la aplicación desde dist/
```

## Pruebas

```bash
pnpm typecheck
pnpm test
pnpm run test:unit
pnpm run test:integration
```

`typecheck`, `test` y `build` usan [Turborepo](turbo.json). Sus tareas internas son `typecheck:app`, `test:app` y `build:app`.

## Dónde empezar a editar

| Archivo o carpeta | Para qué sirve |
| --- | --- |
| [`src/app.ts`](src/app.ts) | Inicializa xTaskJS y configura el adaptador Express, las vistas y los estáticos. |
| [`src/app.config.ts`](src/app.config.ts) | Define el host, el puerto y las opciones de arranque. |
| [`src/home.controller.ts`](src/home.controller.ts), [`src/greeting.service.ts`](src/greeting.service.ts) | Ejemplo de controlador con un servicio inyectado. |
| [`views/home.html`](views/home.html), [`public/`](public/) | Vista `home` y archivos servidos bajo `/assets/`. |
| [`tests/`](tests/) | Pruebas unitarias y de integración HTTP. |

## Configuración de arranque

| Variable | Valor por defecto | Uso |
| --- | --- | --- |
| `HOST`, `PORT` | `127.0.0.1`, `3000` | Dirección y puerto de escucha. |
| `XTASK_DI_STRATEGY` | `lazy` | Usa `eager` si quieres resolver las dependencias al arrancar. |
| `XTASK_DI_METRICS` | Habilitada | Usa `false` para desactivar las métricas de DI. |
| `XTASK_HOT_DEBOUNCE_MS` | `60` | Espera en milisegundos del vigilante del manifiesto con `NODE_ENV=development`. |
| `XTASK_SCAN_WORKERS` | Sin sobrescribir | Los scripts de abajo permiten seleccionar el modo de escaneo. |

```bash
HOST=0.0.0.0 PORT=4000 pnpm start
pnpm run start:parallel       # Escaneo con workers automáticos
pnpm run start:single-worker  # Escaneo con un solo worker
NODE_ENV=production pnpm run start:prod:parallel
```

Con `NODE_ENV=production` se habilita el manifiesto precompilado. Si el arranque no detecta un controlador o un servicio nuevo, detén la app y ejecuta `pnpm run clean:dev && pnpm start` para regenerar el manifiesto.

## Migración a xTaskJS 1.1

El adaptador Express 2 registra la vista como `home` y monta `public/` en `/assets`. Si migras una copia anterior del starter, cambia las referencias de `/app.css` y `/app.js` a `/assets/app.css` y `/assets/app.js`. Los valores que se pasan a la vista se escapan por defecto. Consulta [`package.json`](package.json) y el [lockfile](pnpm-lock.yaml) para ver las versiones que usa la plantilla.

## Recursos

- [Framework y ejemplos](https://github.com/xtaskjs/xtask)
- [Guía del CLI](https://xtaskjs.io/documentation/cli)
- [Issues de la plantilla](https://github.com/xtaskjs/typescript-starter/issues)

## Licencia

MIT, según [`package.json`](package.json).
