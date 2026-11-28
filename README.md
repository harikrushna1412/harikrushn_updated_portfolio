# Harikrushn Moradiya — Portfolio

Personal site for Harikrushn Moradiya, Senior Flutter Developer. React 19 + Vite + Tailwind CSS 4, with Lenis smooth scrolling.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

## Editing content

| What | Where |
| --- | --- |
| Name, role, email, phone, location, nav links | `src/data/profile.js` |
| Profile photo | `src/assets/profile/harikrushn.webp` (hero, 4:5) and `harikrushn-avatar.webp` (navbar, footer) |
| Projects, stats, "also shipped" list | `src/data/projects.js` |
| Hero copy, typed phrases, floating badges | `src/components/Hero.jsx` |
| About text, focus cards, Dart code card | `src/components/About.jsx` |
| Services | `src/components/Services.jsx` |
| Role and education | `src/components/Experience.jsx` |
| AI approach and Trip Planner flow | `src/components/AiApproach.jsx` |
| Skills | `src/components/Skills.jsx` |
| Contact section and form | `src/components/Contact.jsx`, `src/components/ContactForm.jsx` |

## Design

Dark "aurora" theme: midnight surfaces and one teal → sky → violet gradient
(`--aurora` in `src/index.css`) for every accent. Fonts are Bricolage
Grotesque (headings), Geist (body), Instrument Serif (the italic surname) and
JetBrains Mono (labels and code). Sections fade and rise in as they enter the
viewport (`src/components/Motion.jsx`), and everything holds still for
visitors who ask for reduced motion.

`public/og.png` is the link preview image (1200×630), made from the profile photo.

## App screens and colours

`src/assets/shots/<app>_0..2.webp` are the apps' own App Store / Google Play
screenshots, and `src/assets/icons/` their store icons. Each project in
`src/data/projects.js` has a `color` (its brand colour) that tints its
project card: the top edge, the glow behind the screens, the category label,
the metric pill and the hover state of its store buttons.

COC Admin is a private dashboard, so `cocadmin_0.svg` is a drawn stand-in
(made by `scripts/make-screens.py`). Any raster file for an app takes
priority over an SVG with the same name.

## Contact form

The form posts to `api/contact.js`, a Vercel serverless function that sends mail through Resend.
Set `RESEND_API_KEY` in the Vercel project (see `.env.example`).

## Deploying

Built for Vercel. Once the site has a domain, make `og:image` / `twitter:image` in `index.html`
absolute URLs and add a canonical link.
