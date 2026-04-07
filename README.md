# Cosmos — Explorador del Sistema Solar

**Autor:** [Nombre Completo]
**Curso:** [Curso]
**Materia:** Frontend

---

Página web estática e interactiva que permite explorar el sistema solar en 3D. Hacé clic en cualquier planeta para ver sus datos, curiosidades e imágenes reales de la NASA. También incluye la Imagen Astronómica del Día (APOD).

## Temática

Explorador interactivo del sistema solar. El usuario puede navegar una escena 3D con los 8 planetas orbitando el Sol, hacer clic en cada uno para ver información detallada (diámetro, masa, temperatura, curiosidades) e imágenes reales de la NASA.

## Items de la consigna resueltos

### Requisitos mínimos

- [x] 1 página principal
- [x] Al menos 3 secciones (Sistema Solar 3D, Panel de detalle, APOD, Footer)
- [x] Responsive básico (desktop, tablet, mobile)
- [x] Comportamiento con JavaScript (eventos de clic, manipulación del DOM, fetch a APIs)

### Opcional (crédito extra)

- [x] Componentes reutilizables (`Planet.tsx`, `OrbitLine.tsx`, componentes shadcn)
- [x] Animaciones (órbitas 3D, hover, glow, fade-in, slide-in, lightbox)
- [x] Librerías CSS (Tailwind CSS 4, shadcn/ui)
- [x] Fetch de API (NASA APOD + NASA Image and Video Library)
- [x] Dark mode (clic en el Sol para cambiar tema)
- [x] Deploy → [sistema-solar-bice.vercel.app](https://sistema-solar-bice.vercel.app)
- [x] Integración con otras librerías (React Three Fiber, drei, Three.js)

### Conceptos aplicados

- HTML semántico (`<main>`, `<section>`, `<footer>`, `<nav>`, `<h2>`, `<p>`)
- Herramientas CSS (Tailwind 4, CSS Grid, transiciones, backdrop-blur)
- JavaScript (eventos, manipulación de DOM, fetch a APIs externas, Intersection Observer, localStorage)
- Estructura de archivos organizada (`components/`, `data/`, `lib/`, `layouts/`, `pages/`)
- Commits progresivos con mensajes descriptivos

## Funcionalidades

- Sistema solar 3D interactivo con órbitas animadas
- Clic en un planeta para ver su panel de detalle (datos, curiosidades, imágenes de la NASA)
- Imagen Astronómica del Día (APOD) obtenida de la API de la NASA
- Dark mode / Light mode (clic en el Sol para cambiar)
- Lightbox para ver imágenes de la NASA en grande
- Diseño responsive (desktop, tablet, mobile)
- Scroll automático al panel de detalle al seleccionar un planeta

## Herramientas usadas

| Herramienta | Uso |
|-------------|-----|
| [Astro](https://astro.build) | Framework principal (generador de sitios estáticos) |
| [React](https://react.dev) | Componentes interactivos (islands architecture) |
| [Three.js](https://threejs.org) | Renderizado 3D |
| [React Three Fiber](https://r3f.docs.pmnd.rs/) | Renderer de React para Three.js |
| [@react-three/drei](https://drei.docs.pmnd.rs/) | Helpers 3D (OrbitControls, Stars, Html, useTexture) |
| [Tailwind CSS 4](https://tailwindcss.com) | Estilos utilitarios |
| [shadcn/ui](https://ui.shadcn.com) | Componentes de UI (Card, Badge, ScrollArea) |
| [NASA APIs](https://api.nasa.gov) | APOD + NASA Image and Video Library |

## Estructura del proyecto

```
src/
├── components/
│   ├── ui/                  # Componentes shadcn (Card, Badge, ScrollArea)
│   ├── APODSection.astro    # Sección APOD con fetch vanilla JS
│   └── Footer.astro         # Pie de página con créditos
│   └── solar-system/        # Componentes React del sistema solar
│       ├── SolarSystemApp.tsx   # Entry point (React island)
│       ├── SolarSystem.tsx      # Escena 3D con Canvas
│       ├── Sun.tsx              # Sol con textura y toggle de tema
│       ├── Planet.tsx           # Planeta reutilizable con órbita
│       ├── OrbitLine.tsx        # Línea orbital
│       ├── SaturnRings.tsx      # Anillos de Saturno
│       └── PlanetDetail.tsx     # Panel de detalle con stats e imágenes
├── data/
│   └── planets.ts           # Datos estáticos de los 8 planetas
├── layouts/
│   └── Layout.astro         # Layout principal con dark mode
├── lib/
│   ├── utils.ts             # Utilidades (cn)
│   └── nasa.ts              # Helpers para las APIs de la NASA
├── pages/
│   └── index.astro          # Página principal
└── styles/
    └── global.css           # Estilos globales + tema shadcn
public/
└── textures/                # Texturas de planetas (JPG)
```

## Instrucciones para ejecutarlo

### Requisitos previos

- [Node.js](https://nodejs.org) >= 22.12.0
- [Bun](https://bun.sh) (gestor de paquetes)

### Instalación

```bash
# Clonar el repositorio
git clone <url-del-repositorio>
cd astro

# Instalar dependencias
bun install

# Iniciar el servidor de desarrollo
bun run dev
```

El sitio estará disponible en `http://localhost:4321`.

### Build de producción

```bash
bun run build
bun run preview
```

## APIs utilizadas

- **NASA APOD** — `https://api.nasa.gov/planetary/apod` (imagen astronómica del día)
- **NASA Image and Video Library** — `https://images-api.nasa.gov/search` (imágenes de planetas)

Ambas APIs son gratuitas y no requieren autenticación (usan `DEMO_KEY`).
