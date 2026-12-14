# Exp3_S8_Lisbeth_bilbao — Pulso Fit

Aplicación React de seguimiento de entrenamientos para la sumativa 3 de Desarrollo Frontend II (PFY2202).

- Listado **REST** mock: título, duración, categoría, tren, músculos y fecha. Al abrir por primera vez hay **8** ejercicios de tren superior y **7** de tren inferior.
- Registro de ejercicios (`POST /api/entrenamientos`) para sumarlos al **Catálogo de ejercicios**.
- **Crear mi entrenamiento**: la persona pone su nombre y elige de ambas listas.
- **Ver mi entrenamiento**: muestra el plan personal con detalle, calorías totales y tiempo total.
- Detalle **GraphQL** mock: ejercicios, repeticiones, músculos y calorías.
- Estados de **carga / error / datos**, con reintento.
- Identidad: **Pulso Fit**, con el logo horizontal elegido y fotos aprobadas. Flexiones de brazos, remo con mancuerna, dominadas, elevaciones laterales, curl de bíceps, peso muerto rumano, zancadas, extensión de cuádriceps, curl femoral y elevación de talones usan fotos elegidas para esos ejercicios.

## Stack

- Vite + React
- `react-router` (no `react-router-dom`)
- Tailwind CSS
- Apollo Client para GraphQL
- MSW en el navegador y en las pruebas unitarias (mismos handlers)
- **Vitest** + React Testing Library. La rúbrica y la retro S7 mencionan Jest. En la clase de la semana 8 el profesor indicó que no se molesta con Vitest porque el curso usa Vite. Se mantiene Vitest porque ya corre con `vite.config.js`, RTL y coverage v8, sin Babel extra para `import.meta.env`.
- Cypress
- ESLint

## Atomic Design

La UI se arma por capas, sin mezclar responsabilidades:

- **Átomos:** `Boton`, `EnlaceBoton`, `Logo`, `EstadoCarga`, `EstadoAlerta`, `PageHeader`
- **Moléculas:** `TarjetaEntrenamiento`, `FiltrosEntrenamiento`, `ListaEjercicios`, `FormularioPlan`, `SelectorEjercicio`, `ListaTren`
- **Organismos:** `Navigation`, `Footer`
- **Páginas:** `Inicio`, `Entrenamientos`, `RegistrarPlan`, `ArmarPlan`, `MiPlan`, `DetalleEntrenamiento`, `NoEncontrada`

`App` solo ensambla layout y rutas. La carga vive en hooks; el fetch REST en services; GraphQL en `src/graphql`.

## Requisitos

- Node.js LTS
- npm

## Instalación

```bash
npm install
```

Si Cypress no descarga el binario automáticamente:

```bash
npx cypress install
```

El worker de MSW vive en `public/mockServiceWorker.js`. Si falta:

```bash
npx msw init public --save
```

## Scripts

| Comando | Uso |
|---------|-----|
| `npm run dev` | App en `http://localhost:5173` |
| `npm run build` | Compilación de producción |
| `npm run lint` | ESLint |
| `npm test` | Pruebas unitarias (Vitest) |
| `npm run test:coverage` | Cobertura (HTML en `coverage/`) |
| `npm run test:e2e:open` | Cypress abierto (requiere `npm run dev` en otra terminal) |
| `npm run test:e2e` | Cypress headless (requiere el servidor ya levantado) |
| `npm run test:e2e:ci` | Levanta Vite y corre Cypress con `start-server-and-test` |

Orden recomendado: `lint` → `test` / `test:coverage` → E2E.

## Cómo registrar un ejercicio en el catálogo

1. Abre `http://localhost:5173` y entra a **Agregar ejercicio**.
2. Completa nombre del ejercicio, tren, músculos, duración, categoría, repeticiones y calorías.
3. **Agregar ejercicio** lo suma al **Catálogo de ejercicios**, en la lista del tren elegido. El menú de esa pantalla se llama **Catálogo**.

La dirección antigua `/registrar` sigue abriendo la misma pantalla.

## Cómo crear y ver tu entrenamiento

1. Entra a **Crear mi entrenamiento**.
2. Escribe tu nombre y marca ejercicios de tren superior y/o inferior.
3. **Guardar plan de entrenamiento** abre **Ver mi entrenamiento**.
4. Ahí ves tu nombre, el detalle de cada ejercicio, los músculos, las **calorías totales** y el **tiempo total**.

Las direcciones antiguas `/armar` y `/mi-plan` siguen abriendo las mismas pantallas.

Si recargas el navegador, el catálogo vuelve a los 15 ejercicios iniciales. El plan personal se mantiene en la sesión del navegador.

## Cómo probar errores

La interfaz **no muestra botones** de “Simular error”. El manejo es el de un fallo real: carga, alerta con el mensaje del mock y **Reintentar**.

Para provocar un error, abre estas URLs con `npm run dev` (`http://localhost:5173`):

| Qué probar | URL | Qué se debe ver |
|------------|-----|-----------------|
| Error 500 en Inicio | `http://localhost:5173/?error=500` | Alerta en destacados, sin tarjetas mudas, y botón **Reintentar**. |
| Error 500 en el listado | `http://localhost:5173/entrenamientos?error=500` | Alerta con el mensaje del mock y **Reintentar**. |
| Error 404 en el listado | `http://localhost:5173/entrenamientos?error=404` | Alerta: el listado no fue encontrado, y **Reintentar**. |
| Error GraphQL en el detalle | `http://localhost:5173/entrenamientos/1?error=graphql` | Ficha REST visible y alerta GraphQL con **Reintentar**. |
| Ficha inexistente | `http://localhost:5173/entrenamientos/999` | Alerta de entrenamiento no encontrado. |
| Ruta desconocida | `http://localhost:5173/no-existe` | Página 404. |

**Reintentar** limpia el `?error=...` de la URL y vuelve a pedir los datos. Si la recuperación funciona, desaparece la alerta y aparecen los entrenamientos o el detalle GraphQL.

Los mensajes de error salen del mock, no de un texto inventado en la UI.

## Pruebas unitarias

- Archivos `*.test.js` / `*.test.jsx` junto al código.
- Helper `src/test/renderConProveedores.jsx` usado por las pruebas.
- Cliente Apollo **nuevo por prueba**.
- MSW `setupServer` con `onUnhandledRequest: 'error'`.

## Cobertura

`npm run test:coverage` genera `coverage/index.html`.

Umbrales: statements, functions y lines **90%**; branches **80%**.

Exclusiones (mínimas, para no inflar el porcentaje):

- `src/test/**` y archivos de prueba: no son código de producto.
- `src/main.jsx`: arranque del worker MSW y `createRoot`.
- `src/mocks/browser.js`: worker de navegador; el mismo contrato se prueba con `setupServer`.

GraphQL, datos, handlers y componentes **sí entran** en la medición.

## Linting

```bash
npm run lint
```

ESLint está en `eslint.config.js` (flat config). Niveles:

- `error`: reglas recomendadas, hooks, unused vars
- `warn`: `no-console` (se permite `console.error`)
- Se ignoran `dist`, `coverage*` y el worker MSW, no reglas de calidad

En VS Code, `.vscode/settings.json` activa `source.fixAll.eslint` al guardar.

## Cypress

Ejecución en dos terminales, como en clase:

```bash
# Terminal 1
npm run dev

# Terminal 2
npm run test:e2e:open
```

Selectores estables: `data-testid`. En pantallas menores a 1024 px el menú se abre con el botón hamburguesa `nav-menu`.

Flujos:

1. Listado REST separado por tren, con músculos.
2. Navegación listado → detalle.
3. Detalle GraphQL (ejercicios, repeticiones, músculos, calorías).
4. Error 500 por URL + recuperación.
5. Búsqueda y filtro por categoría (extra de la retro S7).
6. Agregar un ejercicio al catálogo.
7. Crear mi entrenamiento y verlo con nombre, detalle, calorías y tiempo.

Cada `it` parte de `cy.visit(...)`.

## CI

Se puede automatizar lint y pruebas con GitHub Actions (`npm run lint` y `npm test`). El E2E local recomendado es `npm run test:e2e:ci`.
