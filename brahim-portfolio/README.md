# Brahim El Habchi — Portfolio

Bold, motion-driven portfolio (inspired by the energy of landonorris.com, original design and assets).
React + TypeScript + Vite + Tailwind + GSAP (ScrollTrigger) + Motion.

    npm install
    npm run dev
    npm run build

Edit `src/data.ts` for your email, LinkedIn and project details. Replace `public/brahim.png` with a higher-resolution photo for a sharper hero.
Optional contact form endpoint: copy `.env.example` to `.env` and set `VITE_FORM_ENDPOINT`.

## Contact form (no account needed)

Set `email` in `src/data.ts`. The form then sends messages to that address through FormSubmit (free, no API key).
The very first message triggers an activation email from FormSubmit: open it and confirm once, and every later message arrives normally.
The form sends an automatic confirmation to the visitor and sets their email as the reply-to address.
Alternative: set `VITE_FORM_ENDPOINT` in `.env` (for example a Formspree URL). If neither is set, the form is replaced by a setup notice.
