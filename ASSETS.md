# Asset Management & Replacement Guide

This document describes all static assets, media files, and external configuration slots in the **Aditya Kiran Personal Studio & KIRA Store** repository.

---

## 1. Verified Core Assets Present

| Asset | Location | Current File / Details |
|---|---|---|
| **Editorial Portrait** | `/public/aditya-kiran.png` | Authentic portrait photo of D. Aditya Kiran provided by user. Displayed with interactive toggle in the hero and on `/about`. |
| **Verified Résumé (PDF)** | `/public/D_ADITYA_KIRAN_RESUME.pdf` & `/public/resume.pdf` | Authentic resume detailing Amrita Vishwa Vidyapeetham education (8.81 CGPA), Traboda Cyberlabs internship, Artsy Technologies ERP internship, and ICCCNT 2025 research publication. |
| **KIRA Terminal Diagram** | `/public/store/kira-console.svg` | SVG technical blueprint for KIRA Command Console. |
| **KIRA Macropad Diagram** | `/public/store/kira-macropad.svg` | SVG CAD schematic for KIRA 4-key tactile rotary macro unit. |
| **KIRA Starter Kit Diagram** | `/public/store/kira-starter.svg` | SVG architecture layers diagram for full-stack boilerplate. |

---

## 2. How to Add or Replace Assets

### A. Updating the Portrait Photo
1. Place your new high-resolution photo in `public/aditya-kiran.png` (or `.jpg`).
2. If using a different filename, update the `src` attribute in:
   - `src/components/HeroVisual.tsx`
   - `src/app/about/page.tsx`

### B. Updating the Résumé PDF
1. Replace `public/D_ADITYA_KIRAN_RESUME.pdf` and `public/resume.pdf` with your latest CV.
2. The download buttons throughout the site automatically point to this static file.

### C. Adding Genuine Project Screenshots
1. Add screenshots to `public/projects/<project-slug>.png`.
2. Reference them inside `src/data/projects.ts` in the respective project entry.
3. The application will render them inside `ProjectCard.tsx` and `src/app/work/[slug]/page.tsx`.

### D. Adding Research Paper Direct PDF / IEEE Link
1. The research paper is currently indexed as:
   - *“Facial Expression Recognition Using Multi-Modal Deep Learning with Graph Attention Networks”* — ICCCNT 2025 (IIT Indore / IEEE EPS / AICTE).
2. When the official IEEE Xplore DOI URL is live, add the link to the `repoUrl` or `liveDemoUrl` field of the `facial-expression-recognition` entry in `src/data/projects.ts`.

### E. Adding KIRA Custom Monogram & Logos
1. Place SVG or PNG logos into `public/kira-logo.svg`.
2. The site currently renders a responsive typographic wordmark `AK /` and `KIRA.` in pure CSS and Tailwind for zero layout shift and maximum clarity across DPI displays.

### F. Social Preview Image (Open Graph)
1. Place a 1200x630 PNG into `public/og-image.png`.
2. Metadata is configured in `src/app/layout.tsx`.

### G. Custom Favicon
1. Place `favicon.ico` or `icon.png` in the `public/` directory or `src/app/icon.png`. Next.js App Router automatically uses it.

---

## 3. External Services Configuration

If you decide to connect live external cloud backends in the future, review `.env.example`:
- **Transactional Email (Resend / SendGrid / Postmark)**: For contact form dispatches and KIRA Store waitlists.
- **Payment Processing (Stripe / Razorpay)**: For KIRA Store inventory checkouts.
- **Vercel Analytics**: Optional analytics tokens.
