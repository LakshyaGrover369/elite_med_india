# Elite Med India — Static Site

A modular, SOLID-leaning Next.js + Tailwind project with Framer Motion animations and a color theme derived from the Elite Med India logo (teal, dark teal, gold, white).

## Getting Started
1. Install dependencies
   ```bash
   npm install
   ```
2. Run locally
   ```bash
   npm run dev
   ```
3. Build a static export (in `out/`)
   ```bash
   npm run build
   ```

### Notes
- Place/replace your logo at `public/logo.jpg` (already added).
- For static hosting, `next.config.ts` sets `output: 'export'` and unoptimized images.
- Code is split into SRP components: `Header`, `Hero`, `Features`, `Products`, `StatsBar`, `CTA`, `ContactForm`, `Footer`.
- Animations use Framer Motion with reusable variants in `src/utils/motion.ts`.
- Tailwind theme is extended with brand colors in `tailwind.config.ts`.
- No server APIs are used; it is fully static.
