# ⚡ Rajat Purnanand Potdar — Full-Stack Java Developer Portfolio & Admin Portal

> **Live Production-Ready Full-Stack Web Application**  
> Built for **Rajat Purnanand Potdar** — Final-Year Engineering Student at **MIT (Maharashtra Institute of Technology, Chhatrapati Sambhajinagar)**, specializing in **Java Backend Development, Spring Boot Microservices, and Java Full-Stack Development**.

---

## 🌟 Overview & Features

### 1. 🌐 Public Viewer Panel
- **Hero Section**: Animated developer introduction, live Java `@RestController` code snippet with copy capability, interactive magnetic CTAs, live availability indicator, and social profiles.
- **About Me**: Deep dive into Rajat's final-year academic status at MIT, engineering philosophy, problem-solving mindset, and metric counters (380+ DSA problems, 18+ projects).
- **Skills & Arsenal**: Filterable categories (Backend, Databases & Cloud, Frontend, Core CS & DSA) with dynamic proficiency indicators and stack tags.
- **Education & Experience Timeline**: Interactive glowing SVG circuit timeline highlighting MIT B.Tech coursework, internships, and enterprise certifications.
- **Services**: High-impact Bento-style engineering service offerings with spotlight hover effects and feature checklists.
- **Showcase Projects**: Filterable project gallery with 3D cards, live metrics, tech stack pills, GitHub repositories, live demo links, and dedicated case study deep dive pages (`/projects/[slug]`).
- **Testimonials**: Endorsements from university professors, tech leads, and capstone project peers with 5-star ratings.
- **Certifications**: Official credentials from Oracle, Spring Academy, HackerRank, and hackathon awards.
- **Technical Blog**: Markdown-driven engineering articles with read times, categories, search filtering, and individual reader pages (`/blog/[slug]`).
- **Interactive Resume**: Web resume view with one-click print and PDF export (`/resume`).
- **Contact & Footer**: Real contact form with real-time validation, database persistence, confetti animation feedback, and admin inbox notification.

### 2. 🛡️ Private Owner Admin Panel (`/admin`)
- **Secure Authentication**: Owner-only login protected by `bcryptjs` password hashing, signed JWT HTTP-only cookies, and server-side authorization guards.
- **Dashboard**: Live analytics tracking Total Projects, Technical Articles, Unread Inquiries, Skills count, and recent activity feeds.
- **Full CRUD Management**:
  - Profile, Bio, Taglines, MIT details, and Social URLs (`/admin/profile`)
  - Projects manager with category filtering, featured toggle, and architecture descriptions (`/admin/projects`)
  - Skills manager with proficiency sliders and dynamic Lucide icon picker (`/admin/skills`)
  - Education & Experience timeline milestones (`/admin/experience`)
  - Services manager with multi-line feature checklists (`/admin/services`)
  - Technical blog markdown writer with live preview and draft/publish workflow (`/admin/blogs`)
  - Certifications & awards manager (`/admin/certifications`)
  - Testimonials manager with star rating selector (`/admin/testimonials`)
  - Contact Message Inbox with unread indicators, status toggles, deletion, and direct mailto replies (`/admin/messages`)
  - Site SEO settings, meta keywords, contact form toggles, and master password change (`/admin/settings`)

---

## 🛠️ Technology Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router, Server Components, Server Actions)
- **Language**: TypeScript (Strict Type Safety)
- **Styling**: Tailwind CSS, PostCSS, Glassmorphism design tokens
- **Database & ORM**: SQLite (Local Zero-Config) / PostgreSQL-Ready via [Prisma ORM](https://www.prisma.io/)
- **Motion & UI**: Framer Motion, Lucide Icons, Canvas Confetti, React Markdown, Remark GFM
- **Security**: BcryptJS, JSON Web Tokens (JWT), HTTP-Only Cookies, Zod input sanitation

---

## 🚀 Getting Started Locally

### 1. Clone & Install Dependencies
```bash
cd "d:\Rajat Potdar Portfolio"
npm install
```

### 2. Configure Environment Variables
Verify `.env` has the following variables configured:
```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="rajat-potdar-portfolio-super-secure-key-2025"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"

INITIAL_ADMIN_EMAIL="admin@rajatpotdar.dev"
INITIAL_ADMIN_PASSWORD="Admin@Rajat2025!"
INITIAL_ADMIN_NAME="Rajat Purnanand Potdar"
```

### 3. Initialize Database & Seed Authentic Data
```bash
npx prisma db push
npm run seed
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 Admin Credentials

- **Admin Login URL**: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
- **Email**: `admin@rajatpotdar.dev`
- **Password**: `Admin@Rajat2025!`
*(A "Fill Seed Admin Credentials" shortcut button is built into the login screen for quick review!)*

---

## 📦 Production Deployment

### Deploying to Vercel + Neon / Supabase PostgreSQL:
1. Push the repository to GitHub.
2. In `prisma/schema.prisma`, change `provider = "sqlite"` to `provider = "postgresql"`.
3. Set your PostgreSQL connection string in `DATABASE_URL` on your hosting provider (Vercel, Railway, Render).
4. Run `npx prisma db push && npm run seed` on the remote database.
5. Deploy on Vercel with standard Next.js preset.
