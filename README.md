# Meridian Studio

A professional landing page for a digital solutions and web development agency, built with React, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Getting started

```bash
npm install
npm run dev
```

Build and preview for production:

```bash
npm run build
npm run preview
```

The build includes a small prerender step (`scripts/prerender.mjs`) that writes the rendered page into `dist/index.html` so crawlers receive the full page content in HTML.

## Contact form

The enquiry form validates input on the client and includes a honeypot field. To receive submissions, copy `.env.example` to `.env` and set:

```
VITE_CONTACT_ENDPOINT=https://your-form-service.example/submit
```

The endpoint should accept a `POST` request with JSON: `{ name, email, projectType, message }`. While the variable is unset, submitting valid details displays an honest preview-mode notice instead of pretending a message was delivered.

## SEO notes

- Canonical, Open Graph, Twitter Card, and JSON-LD placeholders use the reserved domain `https://meridianstudio.example/`. Replace it with the real domain before publishing.
- `public/robots.txt` and `public/sitemap.xml` also reference that placeholder domain.
- `public/og-image.png` and `public/apple-touch-icon.png` should be regenerated once the brand or real domain is finalized.
- `public/privacy.html` and `public/terms.html` are clearly marked templates; replace them with real legal copy.
- Selected projects are illustrative examples, not client case studies or performance claims.

## Structure

```
src/
  components/   Reusable page sections and brand mark
  data/         All page copy and structured section data
  App.jsx       Page composition
  index.css     Tailwind layers and base styles
public/         Icons, optimized SVG previews, SEO and legal files
```
