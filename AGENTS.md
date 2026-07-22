# AGENTS.md — Kicks Studio: Configurador de Zapatillas 3D

## Descripción del proyecto
Mini e-commerce **ficticio** ("Kicks Studio") con un configurador de zapatillas 3D en tiempo real, estilo "Nike By You". El usuario rota y zoomea el modelo, cambia el color de cada parte (cuerpo, suela, cordones, interior, detalles), elige el acabado del material (mate / brillante / cuero) y ve el precio actualizarse en vivo. Proyecto de portfolio personal — todo el contenido (marca, precios, textos) es inventado.

## Stack técnico
- **Vite + React + TypeScript** (SPA pura, sin framework)
- **three + @react-three/fiber + @react-three/drei**
- **zustand** para el estado global (conecta escena 3D ↔ panel de UI)
- **CSS Modules** por componente + `src/styles/global.css` con tokens de diseño
- **pnpm** como gestor de paquetes
- Sin Tailwind ni librerías de utilidades CSS. Sin dependencias pesadas innecesarias.

> ⚠️ **Compatibilidad de versiones:** si el scaffold trae React 19 → usar `@react-three/fiber@^9` + `@react-three/drei@^10`. Si trae React 18 → `@react-three/fiber@^8` + `@react-three/drei@^9`. Verificar antes de instalar.

## ⚡ División de trabajo por fases (IMPORTANTE)

### FASE 0 — Boilerplate (la ejecuta el modelo MiniMax M3)
Solo setup base. **No implementar NADA de 3D, ni componentes de features, ni store, ni lógica de negocio.**

Tareas:
1. Scaffold: `pnpm create vite . --template react-ts` (en este directorio)
2. Instalar dependencias: `three @react-three/fiber @react-three/drei zustand` y `@types/three` como devDependency (respetando la compatibilidad de versiones de arriba)
3. Crear la estructura de carpetas vacía según el árbol de abajo
4. `index.html`: lang="es", title y meta description únicos, Open Graph (`og:title`, `og:description`, `og:image`), favicon, viewport
5. `src/styles/global.css`: reset CSS básico + tokens de diseño (custom properties, ver sección "Tokens")
6. `App.tsx` mínimo que renderice un placeholder temporal (ej: título "Kicks Studio" + texto "configurador en construcción") solo para verificar que todo compila
7. `public/favicon.svg` simple

**Criterios de aceptación de la Fase 0 (verificar antes de darla por terminada):**
- [ ] `pnpm dev` levanta sin errores en consola
- [ ] `pnpm build` compila limpio
- [ ] Estructura de carpetas creada
- [ ] Meta tags SEO/OG presentes en `index.html`
- [ ] Tokens de diseño definidos en `global.css`
- [ ] CERO código 3D / R3F implementado (eso es de la Fase 1)

### FASE 1 en adelante — Desarrollo completo (la ejecuta Kimi K3)
Todo el desarrollo real: modelo 3D, escena, store, UI del configurador, extras y QA. No tocar hasta que la Fase 0 esté terminada y verificada.

**Estado: FASE 1 COMPLETA.** MVP (features 1-5) implementado y verificado, más extra 6 (presets). Verificaciones hechas con Chrome headless vía CDP: carga del modelo, interacciones (preset/color/acabado → precio), consola sin errores, responsive 375px y desktop, build de producción OK.

## Estructura de carpetas (estado final)
```
3d-prueba-kimi/
├── public/
│   ├── models/shoe.glb          → modelo CC0 optimizado (draco)
│   ├── favicon.svg
│   └── og-image.png
├── src/
│   ├── components/
│   │   ├── Header/Header.tsx + Header.module.css   → marca + único <h1>
│   │   ├── Configurator/
│   │   │   ├── Configurator.tsx + .module.css      → layout canvas + panel
│   │   │   ├── Scene.tsx                           → Canvas, luces, Environment, sombras, controles
│   │   │   ├── Shoe.tsx                            → GLB con partes recoloreables
│   │   │   ├── UiPanel.tsx + .module.css           → tabs de partes, swatches, acabados, precio
│   │   └── Footer/Footer.tsx + .module.css         → atribución del modelo si aplica
│   ├── store/configurator.ts    → estado global (zustand)
│   ├── data/options.ts          → partes, paletas de colores, acabados, precios ficticios
│   ├── styles/global.css        → reset + tokens de diseño
│   ├── App.tsx / main.tsx
├── index.html                   → SEO completo
├── AGENTS.md (este archivo)
└── vite.config.ts / tsconfig.json / package.json
```

**Convención de nombres:** PascalCase para archivos y carpetas de componentes. Clases camelCase dentro de los CSS Modules.

## Tokens de diseño (definir en `global.css`, Fase 0)
Tema oscuro de estudio (hace lucir el 3D). Nunca hardcodear colores/tamaños repetidos fuera de estos tokens:
- `--color-bg` (fondo oscuro, ej: `#0f0f12`)
- `--color-surface` (paneles, ej: `#1a1a20`)
- `--color-text` (texto principal, ej: `#f5f5f0`)
- `--color-text-muted`
- `--color-accent` (un acento vibrante estilo sneaker-culture, ej: `#d4ff3f` lima)
- Tipografía, spacing, radios de borde y breakpoints como custom properties reutilizables

## Mobile-first / responsive
- Diseñar primero para 375px, escalar con media queries `min-width` (nunca `max-width` como base)
- Breakpoints: 480px / 768px / 1024px
- Layout: mobile = canvas arriba + panel abajo apilados; desktop = lado a lado
- El canvas de R3F se redimensiona solo; `OrbitControls` soporta touch out of the box (rotar 1 dedo, pinch-zoom)

## Features

### MVP (obligatorio)
1. **Escena de estudio:** `Environment` (HDRI), `ContactShadows`, `OrbitControls` con límites de zoom/ángulo, `dpr` clamp `[1, 2]`
2. **Zapatilla GLB** con partes independientes recoloreables en tiempo real (cuerpo, suela, cordones, interior, detalles)
3. **Panel UI:** selector de parte → swatches de color → selector de acabado (mate / brillante / cuero, ajusta `roughness`/`metalness`)
4. **Precio en vivo** según opciones (datos ficticios en `data/options.ts`)
5. **Toggle auto-rotate** + loader con progreso (`Suspense` + `useProgress` de drei)

### Extras (en este orden de prioridad, si da el tiempo)
6. Presets de combos ("Clásico", "Urbano", "Neón")
7. Vistas de cámara predefinidas con transición suave (`CameraControls`)
8. Botón "descargar mi diseño" (screenshot PNG del canvas)
9. Animación de entrada del modelo

## Modelo 3D (RESUELTO en Fase 1)
- Fuente final: `shoe-draco.glb` (mirror del ejemplo oficial de React Three Fiber, vía repo frontenders-community/shoe-configurator). Ya venía comprimido con Draco (~242KB), sin necesidad de re-optimizar.
- Estructura: 1 mesh con 8 primitivas, cada una con material propio nombrado: `laces`, `mesh`, `caps`, `inner`, `sole`, `stripes`, `band`, `patch` (sin texturas, color plano → recolorear = `material.color.set()`).
- El decodificador Draco se sirve **local** desde `public/draco/` (sin CDN externo): `useGLTF("/models/shoe.glb", "/draco/")`.
- Atribución en el Footer (basado en el ejemplo oficial de R3F/pmndrs).
- ⚠️ Detalle crítico en `Shoe.tsx`: la normalización de escala/posición se hace sobre un **clon** de la escena cacheada (`scene.clone(true)`), nunca sobre la escena original — el doble render de StrictMode reseteaba la escala si se mutaba el objeto cacheado.

## Accesibilidad
- HTML semántico (`<header>`, `<main>`, `<footer>`), un solo `<h1>` por página
- Swatches como `<button>` con `aria-pressed`, foco visible, contraste AA (4.5:1)
- Canvas con `role="img"` + descripción textual del producto

## Performance
- Modelo comprimido (Draco), `dpr` limitado a `[1, 2]`
- Nada de librerías pesadas para animaciones simples (CSS alcanza)

## Deploy
- Target: Vercel. Build command: `pnpm build`, output: `dist/`
- Sin variables de entorno

## Checklist antes de dar por terminado (Fase final)
- [ ] Responsive probado en mobile (375px) y desktop
- [ ] Sin errores en consola del navegador
- [ ] Un solo `<h1>`, meta tags + OG completos
- [ ] Todos los controles accesibles por teclado con foco visible
- [ ] `pnpm build` limpio
- [ ] MVP completo (features 1-5) funcionando
