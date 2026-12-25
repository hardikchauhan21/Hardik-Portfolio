# Hardik Chauhan — AI/ML Engineer Portfolio

Production-quality personal portfolio built with **React 18 + TypeScript + Tailwind CSS + Lucide icons**.

## Quick start

```bash
npm install
npm run dev      # local development
npm run build    # production build (outputs to dist/)
```

## Project structure

```
src/
├── data/portfolio.ts      # ← ALL content lives here (single source of truth)
├── hooks/                 # useReveal (scroll animations), useScrolled (navbar)
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx           # headline, portrait and buttons
│   ├── NeuralNetwork3D.tsx # moving background in the hero
│   ├── About.tsx
│   ├── FocusAreas.tsx
│   ├── Skills.tsx
│   ├── Experience.tsx     # vertical timeline
│   ├── Projects.tsx       # editorial cards + case-study modal
│   ├── ProjectVisual.tsx  # small SVG charts of the main result
│   ├── Education.tsx
│   ├── Certifications.tsx
│   ├── Leadership.tsx
│   ├── CodingStats.tsx
│   ├── OpenToWork.tsx
│   ├── Contact.tsx        # validated form (mailto fallback)
│   ├── Footer.tsx
│   ├── Section.tsx        # section shell (label/heading/subheading)
│   └── Reveal.tsx         # scroll-reveal wrapper
└── App.tsx
public/assets/             # portrait.jpg + Hardik_Chauhan_Resume.pdf
```

## Maintaining the portfolio

Everything is data-driven — edit **`src/data/portfolio.ts`** to update:

- Personal info, social links, target roles
- Experience entries (add/remove internships)
- Projects: add an object to `projects`. `featured: true` gives a large card,
  `false` a small research card. Pick a chart in `ProjectVisual.tsx` with `visual`.
- Smaller projects: add a title, a sentence and a link to `moreProjects`
- Skills, certifications, leadership, education

## Contact form

The form has full client-side validation. No backend is configured, so it falls
back to opening the visitor's mail client. To use a real provider (Formspree,
EmailJS, custom API), POST the form data in `Contact.tsx` where marked
`Integration point`.

## Accessibility & performance

- Semantic HTML, ARIA labels, keyboard-navigable modal (Esc to close)
- Focus-visible rings, skip-to-content link, logical heading hierarchy
- `prefers-reduced-motion` respected for all animations
- Fully responsive (mobile → large desktop), no horizontal scrolling
