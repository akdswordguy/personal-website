# D. Aditya Kiran — Personal Studio & KIRA Store

> **Systems, Backend & Full-Stack Engineer** · Amrita Vishwa Vidyapeetham, Kerala  
> Personal Brand: **ADITYA KIRAN** · Product Brand: **KIRA** · Store: `/kira-store`

---

## 1. Overview & Brand Identity

This repository contains the production personal digital studio and product storefront for **D. Aditya Kiran**. It merges a high-credibility engineering portfolio (featuring proctoring infrastructure for 2,500+ teams, 500+ user ERP systems, and ICCCNT 2025 deep learning research) with **KIRA Store**, a dedicated studio storefront for developer tools and upcoming hardware releases.

### Design System
- **Background**: Near-black `#090A0B`
- **Surfaces**: Graphite `#111315` and `#191C1F`
- **Primary Text**: Warm off-white `#F3F2ED`
- **Secondary Text**: Muted gray `#92969B`
- **Accent**: Electric lime `#C7FF5E`
- **Borders**: Graphite `#292D31`
- **Typography**: Clean modern sans-serif with monospace technical coordinate markers

---

## 2. Verified External Links & Project Repositories

Every link displayed in the portfolio connects to a verified, authenticated resource:

| Project | Category | Verified Destination |
|---|---|---|
| **ICPC Prelims Proctoring System** | Systems / Security | [github.com/akdswordguy/proctorICPC](https://github.com/akdswordguy/proctorICPC) |
| **ICPC Balloon Management Interface** | Full-Stack / Operations | [github.com/akdswordguy/Balloon_Interface](https://github.com/akdswordguy/Balloon_Interface) |
| **School ERP & Timetable Engine** | Backend / ERP | [github.com/akdswordguy/ERP-System](https://github.com/akdswordguy/ERP-System) |
| **Skylark Conversational BI Agent** | AI / Data | [github.com/akdswordguy/skylark-bi-agent](https://github.com/akdswordguy/skylark-bi-agent) · [Live Vercel Demo](https://skylark-bi-agent-lemon.vercel.app) |
| **FactionTurf** | Full-Stack | [github.com/akdswordguy/FactionTurf](https://github.com/akdswordguy/FactionTurf) · [Live Vercel Demo](https://faction-turf.vercel.app) |
| **ExamPrepScraper** | Tools | [github.com/akdswordguy/examPrepScraper](https://github.com/akdswordguy/examPrepScraper) |
| **Luxora E-Commerce** | Full-Stack | Architectural Case Study (`/work/luxora-ecommerce`) · (Source repo marked internal) |
| **FER with Graph Attention Networks** | Research | ICCCNT 2025 publication (IIT Indore / IEEE EPS / AICTE) (`/work/facial-expression-recognition`) |
| **GitHub Profile** | Profile | [github.com/akdswordguy](https://github.com/akdswordguy) |
| **LinkedIn Profile** | Profile | [linkedin.com/in/aditya-kiran-b91a08279](https://linkedin.com/in/aditya-kiran-b91a08279) |
| **Verified Résumé** | Static Download | `/D_ADITYA_KIRAN_RESUME.pdf` |

---

## 3. Technology Stack

- **Framework**: [Next.js](https://nextjs.org/) 16 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4 with custom dark design tokens
- **Icons**: [Lucide React](https://lucide.dev/)
- **SEO & Metadata**: Dynamic Sitemap (`/sitemap.xml`), Robots (`/robots.txt`), Open Graph tags

---

## 4. Setup and Run Locally

### Prerequisites
- Node.js (v20+ recommended)
- npm or pnpm

### Installation
```bash
# Clone the repository
git clone https://github.com/akdswordguy/personal-website.git
cd personal-website

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
```bash
npm run build
npm run start
```

---

## 5. Site Architecture & Route Map

- `/` — Studio Homepage (Hero, Live Telemetry, Verified Metrics, Selected Work, KIRA Feature, Closing CTA)
- `/work` — Filterable Work Archive (Search, Categories: All, Systems, Backend, Full-Stack, Research, Tools)
- `/work/[slug]` — Deep-dive Case Studies with Problem, Architecture, Technologies, and Outcomes
- `/about` — Biography, Education (Amrita 8.81 CGPA), Internships (Traboda & Artsy), ICCCNT 2025 Paper, and Skills
- `/kira-store` — KIRA Storefront with honest empty launch state, product catalog, and waitlist
- `/kira-store/[slug]` — Product detail specification view
- `/contact` — Direct channels (Email, Phone, LinkedIn, GitHub), validated inquiry form, and resume download
- `/privacy` — Privacy notice explaining zero-tracking and email ethics
- `/not-found` — Custom 404 page

---

## 6. How to Update Project Content

All project data is stored in a clean, typed configuration file:
`src/data/projects.ts`

To add a new project:
```typescript
{
  slug: "new-system",
  title: "My New System",
  category: "Backend",
  tagline: "High-throughput data engine",
  summary: "Brief description of the problem solved...",
  role: "Lead Architect",
  timeline: "2026",
  featured: true,
  repoUrl: "https://github.com/akdswordguy/...",
  liveDemoUrl: "https://...",
  technologies: ["Python", "FastAPI", "Redis"],
  metrics: [{ label: "Throughput", value: "10k req/s" }],
  problem: "...",
  solution: "...",
  architectureDetails: ["..."],
  challenges: ["..."],
  outcomes: ["..."]
}
```

---

## 7. How to Add the First Real KIRA Product

KIRA products are configured in:
`src/data/products.ts`

When a product is ready for manufacturing or public release:
1. Update `status` to `"available"`.
2. Set a real `price` and `currency`.
3. Add CAD / studio product photographs to `public/store/`.
4. Connect Stripe or Razorpay checkout links to `externalUrl`.

---

## 8. Deploying to Vercel

The site is built with standard Next.js App Router conventions and zero custom server dependencies, making it 100% plug-and-play for Vercel:

1. Push your changes to GitHub:
   ```bash
   git add .
   git commit -m "Complete personal portfolio and KIRA Store"
   git push origin main
   ```
2. Log into [vercel.com](https://vercel.com).
3. Click **"Add New Project"** and select `akdswordguy/personal-website`.
4. Leave build settings as default (`next build`).
5. Click **"Deploy"**.

---

## 9. External Services Checklist

Currently, all forms and buttons operate in transparent client-side mode:
- **Contact Form**: Uses client-side validation and generates prefilled `mailto:` sessions.
- **KIRA Store**: Displays honest `"THE NEXT THING IS IN THE WORKS."` launch states and records client-side waitlist requests.
- **Optional future additions**:
  - Resend / SendGrid API key for direct server-side email dispatch.
  - Stripe / Razorpay API key for live e-commerce checkouts.
