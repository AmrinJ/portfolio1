# Amrin J — UI/UX & Product Design Portfolio

An interactive, editorial-style portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, **GSAP**, and **Lucide Icons**.

## Quick Customization

1. **Add Your Portrait Photograph**
   - Place your portrait image in `public/portrait.jpg`.
   - The Hero section automatically loads `/portrait.jpg` and falls back to the framed `AJ` monogram placeholder until the file is added.

2. **Edit Case Study Placeholders & Details**
   - All copy, skills, projects, achievements, timeline milestones, and case study sections are centralized in `src/data/portfolioData.js`.
   - Search for `[Editable Placeholder:` in `src/data/portfolioData.js` to add post-testing observations or future project outcomes.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
