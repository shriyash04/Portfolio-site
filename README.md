# Shriyash Khot — Freelance Web Developer Portfolio

A modern, responsive personal portfolio website for **Shriyash Khot**, focused on showcasing high-quality business websites, B2B websites, landing pages, redesigns, and frontend development work.

The project combines a polished public portfolio with an authentication-protected admin dashboard for managing projects, website content, enquiries, media, settings, and visitor analytics.

> **Portfolio note:** The projects shown in this repository, including Aarav Textiles and Atelier Forma, are self-initiated portfolio concepts. They are not presented as real client work.

## ✨ Features

### Public Portfolio
- Premium responsive portfolio experience
- Hero, work, services, process, about, FAQ, and contact sections
- Project case studies with detailed project information
- Responsive design for mobile, tablet, and desktop
- Subtle modern animations and interactions
- Contact / project enquiry flow
- SEO metadata, Open Graph metadata, `robots.txt`, and `sitemap.xml`
- Person / ProfilePage structured data for personal-brand SEO

### Admin Dashboard
Authentication-protected owner dashboard with:
- Dashboard overview and visitor metrics
- Project CRUD
- Publish / unpublish projects
- Featured-project controls
- Project ordering
- Website content management
- Services and process management
- SEO and social metadata management
- Enquiry / CRM management
- Visitor analytics
- Media library
- Site settings
- Admin password change

### Backend & Data
- Express server for API routes
- Supabase PostgreSQL for persistent storage
- Server-side JWT authentication
- HTTP-only authentication cookie support
- Protected `/api/admin/*` endpoints
- bcrypt password hashing
- Real visitor-event tracking
- Supabase Row Level Security policies
- Environment-variable based configuration

## 🛠 Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Express
- Supabase PostgreSQL
- `@supabase/supabase-js`
- JWT
- bcryptjs
- Cookie Parser
- Motion / animation tooling

## 📁 Project Structure

```text
.
├── src/
│   ├── admin/
│   ├── components/
│   ├── pages/
│   ├── services/
│   └── ...
├── server/
│   ├── db.ts
│   └── supabase-schema.sql
├── server.ts
├── public/
├── package.json
├── package-lock.json
├── .env.example
└── README.md
```

## ⚙️ Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/shriyashkhot/YOUR-REPOSITORY.git
cd YOUR-REPOSITORY
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a local `.env` file from `.env.example`.

Example:

```env
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
SUPABASE_ANON_KEY=
DATABASE_URL=
ADMIN_USERNAME=
ADMIN_PASSWORD=
JWT_SECRET=
APP_URL=http://localhost:3000
```

Never commit `.env` or real secrets to GitHub.

### 4. Configure Supabase

Run the SQL in:

```text
server/supabase-schema.sql
```

inside the Supabase SQL Editor.

The schema creates the tables required for projects, content, enquiries, analytics, media, settings, and admin users.

### 5. Start the development server

```bash
npm run dev
```

The Express/Vite development server runs locally and serves the portfolio and API.

## 🔐 Admin Dashboard

The admin area is protected by authentication and should not be treated as public content.

Owner access is available through the project's admin route / access flow.

Do not store admin passwords, JWT secrets, Supabase service-role keys, or database credentials in source control.

## 🚀 Production

The project is structured for production deployment with an external PostgreSQL database and environment-based secrets.

For Vercel or another production host:

1. Configure the required environment variables in the hosting dashboard.
2. Use the production Supabase project.
3. Keep server-side secrets private.
4. Build the project with:

```bash
npm run build
```

5. Verify public pages, API routes, authentication, admin functionality, enquiries, and analytics after deployment.

## 🔎 SEO

The portfolio includes:
- Personal-name focused metadata
- Canonical URL configuration
- Open Graph metadata
- Sitemap
- Robots rules
- Profile / Person structured data
- Crawlable public pages
- Admin/API indexing protection

Canonical website:

**https://shriyashkhot.in/**

## 📊 Analytics & Privacy

Visitor analytics are designed around anonymous visitor/session identifiers and basic request metadata needed for portfolio analytics.

The admin dashboard can display:
- Unique visitors
- Page views
- Project views
- Device distribution
- Referrer information
- Recent visitor activity
- Daily visitor trends

No fabricated analytics should be used in production.

## 📌 Portfolio Projects

### Aarav Textiles
**B2B textile manufacturer website concept**

A modern B2B manufacturing website focused on product presentation, technical information, trust, manufacturing capability, and enquiry workflows.

### Atelier Forma
**Premium interior architecture studio website concept**

An editorial, image-driven architecture/interior design website focused on project storytelling, visual presentation, materiality, and consultation enquiries.

Both are self-initiated portfolio projects created to demonstrate design, frontend engineering, responsive UX, and business-focused website development.

## 👤 About

**Shriyash Khot**  
Freelance Web Designer & Frontend Developer

Website:  
https://shriyashkhot.in/

GitHub:  
https://github.com/shriyashkhot

LinkedIn:  
https://linkedin.com/in/shriyashkhot

## 📄 License

This repository is primarily a portfolio demonstration project. No open-source license is currently specified.

## ⚠️ Disclaimer

This repository contains fictional portfolio concepts and demonstration content. Project names, business details, statistics, testimonials, certifications, locations, and other example information should not be interpreted as real client claims unless independently verified.
