# Ratri — The Living Archive

Ratri is an experimental immersive portfolio experience inspired by Indian temple architecture, night-time landscapes, Indian art, memory, geometry, and storytelling.

The project is being developed as an original visual experience, using projects such as Kage as a visual quality benchmark while **not copying Kage's assets, source code, branding, or visual implementation**.

## Current Status

Ratri is under active development. The current scene establishes the foundation for:

- Dark cinematic temple environment
- Scroll-driven camera movement
- Indian temple-inspired architecture
- Stone paths and pillars
- Night sky and stars
- Moon and moonlight
- Fireflies
- Atmospheric mist
- Diya-based warm lighting
- Bloom, ambient occlusion, and vignette
- Minimal editorial typography
- Chapter-based narrative structure

The visual system is being developed iteratively rather than treated as a finished experience.

```text
Foundation
   ↓
Atmosphere
   ↓
Celestial + Firelight
   ↓
Hero Architecture
   ↓
Stone / Material Fidelity
   ↓
Architectural Detailing
   ↓
Narrative Chapters
   ↓
Portfolio Content
   ↓
Performance + Responsive Polish
```

## Tech Stack

- React
- TypeScript
- Vite
- Three.js
- React Three Fiber
- @react-three/postprocessing
- Cormorant Garamond
- DM Mono

## Requirements

Recommended:

- Node.js 20+
- npm 10+
- VS Code

Check your versions:

```powershell
node --version
npm --version
```

## Getting Started

```powershell
git clone <repository-url>
cd ratri
npm install
npm run dev
```

Vite will normally serve the application at:

```text
http://localhost:5173
```

## Production Build

```powershell
npm run build
npm run preview
```

## Project Structure

```text
ratri/
├── public/
├── src/
│   ├── app/
│   │   └── App.tsx
│   ├── data/
│   │   └── chapters.ts
│   ├── hooks/
│   │   └── useScrollProgress.ts
│   ├── materials/
│   │   └── AncientStoneMaterial.tsx
│   ├── scene/
│   │   ├── atmosphere/
│   │   │   ├── DiyaField.tsx
│   │   │   ├── Fireflies.tsx
│   │   │   ├── Mist.tsx
│   │   │   ├── Moon.tsx
│   │   │   ├── MoonLight.tsx
│   │   │   └── NightSky.tsx
│   │   ├── architecture/
│   │   │   ├── Mandapa.tsx
│   │   │   ├── StonePath.tsx
│   │   │   ├── StonePillar.tsx
│   │   │   └── TempleGate.tsx
│   │   ├── effects/
│   │   │   └── PostProcessing.tsx
│   │   ├── environment/
│   │   │   └── Environment.tsx
│   │   ├── RatriCamera.tsx
│   │   └── RatriWorld.tsx
│   ├── styles/
│   │   └── global.css
│   ├── ui/
│   │   └── Intro.tsx
│   ├── visual/
│   │   └── constants.ts
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.js
├── .gitignore
└── README.md
```

The structure will evolve as the visual system grows.

## Scene Architecture

```text
RatriWorld
│
├── Camera
│   └── RatriCamera
├── Lighting
│   ├── Ambient
│   ├── MoonLight
│   └── Diya lights
├── Celestial
│   ├── Moon
│   └── NightSky
├── Atmosphere
│   ├── Mist
│   └── Fireflies
├── Architecture
│   ├── StonePath
│   ├── Mandapa
│   ├── StonePillar
│   └── TempleGate
├── Environment
└── Post Processing
    ├── N8AO
    ├── Bloom
    └── Vignette
```

## Design Philosophy

Ratri is not intended to be a generic 3D portfolio. It is being designed as an interactive architectural journey through a living archive.

The visual language combines:

- Indian temple architecture
- Ancient stone
- Night
- Moonlight
- Firelight
- Atmospheric depth
- Minimal typography
- Slow camera movement
- Scroll-driven storytelling

The experience should feel contemplative rather than game-like.

### Lighting

```text
Cool moonlight
      +
Warm diya light
      +
Deep architectural shadows
      +
Subtle atmospheric scattering
      ↓
Cinematic depth
```

The moon provides broad environmental illumination while diyas provide localized warm pools of light.

## Visual Fidelity

Kage is used only as a **visual quality benchmark**.

Ratri's implementation is intended to remain original. The project should progressively improve:

1. Geometry quality
2. Material realism
3. Texture variation
4. Lighting
5. Shadows
6. Atmospheric depth
7. Composition
8. Camera choreography
9. Environmental storytelling
10. Performance

The objective is not to reproduce Kage, but to reach a comparable level of polish while developing a distinct Indian architectural identity.

## Development Principles

### Build systems, not isolated effects

A visual feature should belong to a reusable scene system.

```text
Diya
 ├── geometry
 ├── flame
 ├── glow
 └── local illumination
```

### Prefer believable lighting

The scene should distinguish between environmental light, localized light, emissive surfaces, and atmospheric effects.

### Avoid visual noise

Mist, bloom, fireflies, and particles should support the scene rather than announce themselves.

### Preserve performance

Geometry count, texture size, light count, post-processing cost, and draw calls must be considered as the experience becomes more detailed.

## Development Workflow

Before each visual iteration:

1. Run the existing application.
2. Check the current scene visually.
3. Identify one system to improve.
4. Change only the required files.
5. Run TypeScript/build validation.
6. Test in the browser.
7. Compare against the intended visual direction.
8. Commit the stable iteration.

```powershell
npm run dev
npm run build
```

## Git Workflow

Suggested branches:

```text
main
develop
feature/atmosphere
feature/moon
feature/diya-lighting
feature/architecture
feature/portfolio-content
```

Example commits:

```text
feat: add procedural moon surface
feat: introduce localized diya lighting
feat: improve stone material
feat: add mandapa architecture
fix: remove transparent mist artifacts
refactor: reorganize scene systems
```

## Copyright / Originality

Ratri is an original project.

External projects may be studied for interaction patterns, technical approaches, rendering techniques, general visual quality, and inspiration.

Ratri should not directly copy proprietary assets, artwork, textures, models, source code, branding, logos, or distinctive content.

Any external asset introduced into Ratri should have its licensing terms checked before inclusion.

## License

License terms for the Ratri project will be defined separately.

Until a license is explicitly added to the repository, do not assume that the project is licensed for unrestricted reuse.

## Author

## **Sanjay22ai**

Ratri is a personal exploration of creative engineering, Three.js, React, interactive storytelling, Indian art and architecture, procedural graphics, and immersive portfolio design.
