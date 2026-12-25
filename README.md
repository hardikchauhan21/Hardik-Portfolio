# Portfolio

The source of [hardik-portfolio-cyan.vercel.app](https://hardik-portfolio-cyan.vercel.app). React, TypeScript, Tailwind CSS and Vite.

```bash
npm install
npm run dev      # local development
npm run build    # type check and production build in dist/
```

| To change | Edit |
| --- | --- |
| Text, projects, jobs, skills and links | `src/data/portfolio.ts` |
| Charts of the results | `src/components/Chart.tsx` |
| Project layout | `src/components/Projects.tsx` |
| Page order and the other sections | `src/App.tsx` |
| Colors and font | `tailwind.config.js` |
| Resume, portrait and screenshots | `public/assets/` |

In a project's `result`, text between `**` gets the yellow highlight. Vercel publishes every push to `main`.
