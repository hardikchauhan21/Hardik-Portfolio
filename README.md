# Portfolio

The source of [hardik-portfolio-cyan.vercel.app](https://hardik-portfolio-cyan.vercel.app). React, TypeScript, Tailwind CSS, three.js and Vite.

```bash
npm install
npm run dev      # local development
npm run build    # type check and production build in dist/
```

| To change | Edit |
| --- | --- |
| Text, projects, jobs, skills and links | `src/data/portfolio.ts` |
| Charts of the results | `src/components/Chart.tsx` |
| Project list and project pages | `src/components/Projects.tsx`, `src/components/ProjectPage.tsx` |
| Colors and fonts | `tailwind.config.js` |
| Resume, portrait and screenshots | `public/assets/` |

In a project's `result`, text between `**` gets the highlight. Vercel publishes every push to `main`.

## The block world

| File in `src/world/` | What it does |
| --- | --- |
| `terrain.ts` | Perlin noise makes the hills, river, trees and lamps of an island from a seed |
| `mesher.ts` | Turns the blocks into one mesh, keeps only the visible faces and darkens the corners |
| `atlas.ts` | Draws the block textures of the four worlds, 8 x 8 pixels each |
| `critters.ts` | The animals, made of boxes |
| `Sky.ts` | Birds and a balloon by day, stars and shooting stars at night |
| `World.ts` | Light, camera, animals that walk, and breaking, building and fixing blocks |

The page animations use CSS and the small helpers in `src/motion.ts`. With "reduce motion" on, the page stands still.

There are no 3D model or texture files. The idea of a portfolio with a block terrain that you can regenerate comes from Yash Dagar's portfolio. The code, the world and the animals here are new. Built with help from Claude.
