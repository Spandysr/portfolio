# Spandana S R — Portfolio

A recruiter-focused portfolio for AI/ML, GenAI, and cybersecurity roles, built with React, TypeScript, and Vite. Project and profile content is maintained in [`src/data/portfolio.ts`](src/data/portfolio.ts).

## Local development

```bash
npm install
npm run dev
```

## Checks

```bash
npm run build
npm run lint
```

## Deploy to Vercel

1. Import `Spandysr/My_Portfolio` in Vercel and select the `main` branch.
2. Use the detected Vite settings, or set the build command to `npm run build` and output directory to `dist`.
3. Add `spandanasr.me` in **Project → Settings → Domains**, then configure the DNS records Vercel displays at your DNS provider.
4. Set `https://spandanasr.me` as the primary domain and enable HTTPS. The canonical link, sitemap, and robots file already use this domain.
5. Redeploy after DNS verification. No API keys or runtime environment variables are required.

The site is a static Vite build. Vercel serves `public/robots.txt`, `public/sitemap.xml`, and the downloadable resume from the generated `dist/` directory.

## Content and assets

- Update profile, projects, experience, education, skills, certifications, and contact information in `src/data/portfolio.ts`.
- The website resume is `public/Spandana_S_R_Resume_Website.pdf`.
- Project cards only render code links for repositories that were checked. No live demo URLs are currently listed.
- The hero uses `/hero-clean.webp` as its base and reveals `/hero-ai.webp` only through a soft, cursor-driven mask. The images use the same 1344 × 756 layout; the source PNGs are kept in `public/hero-clear.png` and `public/hear-ai.png`.
- The reveal follows mouse, pen, and touch input, and the “Reveal AI mode” control provides a keyboard-accessible persistent reveal. Touch gestures preserve vertical page scrolling, and reduced-motion preferences disable continuous blob morphing.
- The cybersecurity project card has a one-shot shield-and-particle reveal when it enters the viewport; it honors reduced-motion preferences.
- The RAG project card has a one-shot document-node connection reveal with the same viewport and reduced-motion behavior.
- The Contact section has a one-shot paper-plane delivery reveal that lands at a glowing contact node.
- The previous 3D avatar implementation and its unused model, animation, and fallback assets have been removed.

The original MIT license and its copyright notice are preserved in [`LICENSE`](LICENSE).
