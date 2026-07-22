# Kicks Studio — Configurador de Zapatillas 3D

> Diseñá tu par perfecto, en 3D y en vivo.

Un mini e-commerce ficticio estilo **Nike By You**: rotá y zoomeá una zapatilla 3D, elegí el color de cada parte (cuerpo, suela, cordones, etc.), aplicá el acabado del material (mate / brillante / cuero) y mirá el precio actualizarse en tiempo real. Proyecto de portfolio personal — toda la marca, precios y textos son inventados.

![Vista desktop del configurador](docs/preview-desktop.png)

---

## ✨ Características

- 🎨 **Personalización en tiempo real** de 8 partes independientes: cuerpo, suela, cordones, interior, tiras, puntera, talón y parche
- 🖌️ **3 acabados de material** que ajustan `roughness`/`metalness` (mate, brillante, cuero) — los reflejos se ven distintos al instante
- 💰 **Precio en vivo** con base + extras por colores premium y acabados
- 🎬 **Combos predefinidos**: Clásico, Urbano y Neón de un click
- 🔄 **Rotación, zoom y auto-rotate** con `OrbitControls` (touch + mouse out of the box)
- 🏠 **Escena de estudio** con iluminación generada localmente (Lightformers, sin HDRI externo) y sombras de contacto suaves
- ⏳ **Loader con barra de progreso** que sigue la carga del modelo con `useProgress`
- 📱 **Mobile-first real**: 375px arriba → desktop lado a lado, canvas que se redimensiona solo
- 🌗 **Render loop on-demand** (`frameloop="demand"`): el canvas solo pinta cuando algo cambia, dejando la CPU libre estando idle
- ♿ **Accesibilidad**: swatches como `<button>` con `aria-pressed`, switch con `role="switch"`, canvas con `role="img"` + descripción, foco visible, contraste AA

<details>
<summary>Ver mobile</summary>

![Vista mobile del configurador](docs/preview-mobile.png)

</details>

<details>
<summary>Ver custom (Dorado + Brillante sobre cuerpo)</summary>

![Combinación custom con material brillante dorado](docs/preview-custom.png)

</details>

---

## 🧰 Stack

| | |
|---|---|
| **Framework** | Vite + React 19 + TypeScript (SPA pura) |
| **3D** | three · @react-three/fiber · @react-three/drei |
| **Estado** | zustand (conecta escena 3D ↔ panel de UI) |
| **Estilos** | CSS Modules por componente + tokens de diseño en `global.css` |
| **Paquete** | pnpm |

Sin Tailwind, sin librerías de UI pesadas, sin CDNs externos — todo se sirve localmente (modelo + decoder Draco + iluminación).

---

## 🚀 Cómo correrlo

```bash
pnpm install
pnpm dev      # http://localhost:5173
```

Build de producción y preview:

```bash
pnpm build
pnpm preview
```

Reauditar el bundle (genera `dist/stats.html`):

```bash
# en Windows (PowerShell)
$env:ANALYZE=1; pnpm build
# en macOS/Linux
ANALYZE=1 pnpm build
```

---

## 🗂️ Estructura

```
src/
├── components/
│   ├── Header/                      # marca + único <h1>
│   ├── Configurator/
│   │   ├── Configurator.tsx         # layout canvas + panel
│   │   ├── Scene.tsx                # Canvas, luces, Environment, OrbitControls
│   │   ├── Shoe.tsx                 # GLB con partes recoloreables
│   │   └── UiPanel.tsx              # tabs, swatches, acabados, precio
│   └── Footer/                      # atribución del modelo
├── store/configurator.ts            # estado global (zustand)
├── data/options.ts                  # partes, paletas, acabados, precios, presets
└── styles/global.css                # reset + tokens de diseño
public/
├── models/shoe.glb                  # modelo Draco-comprimido (~242 KB)
└── draco/                           # decoder Draco servido localmente (sin CDN)
```

---

## 🔍 Detalle técnico que vale la pena contar

La normalización de escala/posición del modelo se hace sobre un **clon** de la escena cacheada (`scene.clone(true)`), nunca sobre la original. En un primer intento mutar la escena directa funcionaba hasta que React 19 StrictMode ejecuta el render dos veces y la segunda pasada le **resetaba la escala** al objeto cacheado, dejando una zapatilla gigante fuera de cámara. Clonar resuelve el problema limpiamente y el memo queda idempotente.

---

## ♿ Accesibilidad

- HTML semántico (`<header>`, `<main>`, `<footer>`) y **un solo `<h1>`**
- Swatches y tabs como `<button>` con `aria-pressed`
- Switch de auto-rotate con `role="switch"` + `aria-checked`
- Canvas con `role="img"` y `aria-label` descriptivo
- Foco visible (`:focus-visible`) y contraste de color AA (4.5:1) verificado con Lighthouse
- Respeta `prefers-reduced-motion` (auto-rotate arranca apagado si el usuario lo pide)

---

## 📊 Performance

Lighthouse (mobile, throttling simulado, sobre build de producción):

| Categoría | Score |
|---|---|
| Performance | ~60-70 (oscila — el TBT restante es el parseo de three.js, inherente a la lib) |
| Accessibility | **100** |
| Best Practices | **100** |
| SEO | **100** |

El win más grande de performance fue pasar el render loop a **on-demand** (`frameloop="demand"` cuando no hay auto-rotate): el TBT bajó de ~161 s a ~5 s porque el canvas deja de martillar la CPU a 60 fps aunque nadie esté interactuando.

---

## 📦 Deploy

Pensado para **Vercel**:

- Build command: `pnpm build`
- Output directory: `dist/`
- Sin variables de entorno

---

## 🙏 Atribuciones

- **Modelo 3D**: basado en el ejemplo oficial de **React Three Fiber** (pmndrs), comprimido con Draco.
- **Iluminación**: `Lightformer` de @react-three/drei (no requiere HDRI externo).
- Kicks Studio es una marca ficticia. Proyecto de portfolio — todo el contenido (precios, textos, branding) es inventado.

---

## 📄 Licencia

Código bajo licencia MIT — libre para usar, modificar y aprender.
El modelo 3D pertenece a sus respectivos autores (ver atribución arriba).