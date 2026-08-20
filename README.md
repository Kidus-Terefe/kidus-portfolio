# Kidus Terefe — Personal Portfolio Website 🚀

A modern, interactive, and SEO-optimized portfolio website for **Kidus Terefe**, Software Engineering Student at Addis Ababa University and Full-Stack Developer.

---

## 🌟 Live Demo & Portfolio Highlights

- **Hero & Dynamic Intro**: Typewriter tagline, live availability status, quick resume download & social links.
- **Academic Journey & Education**: Addis Ababa University (B.Sc. Software Engineering, Expected 2029) & Vision Academy (4.0 GPA Valedictorian) with relevant coursework.
- **Interactive Skills Grid**: Categorized filter tabs (Languages, Frontend, Database, Tools) with real-time search & proficiency tags.
- **Featured Projects Showcase**:
  - **Dormitory Management System**: Java, MySQL, OOP 3-Tier Architecture, Role-Based Access Control (RBAC).
  - **Sitota Gifting Platform**: AI pipeline, Full-Stack web application, CSV batch import, Agile team collaboration.
- **Deep-Dive Project Modals**: Architectural breakdown, key accomplishments, technical metrics, and GitHub source links.
- **Leadership & Community Impact**: Medical Club Founder & Social Media Head, Learning Commence Educator.
- **Interactive ATS Resume Viewer**: Clean, recruiter-ready modal view with instant **Print to PDF** functionality.
- **Functional Contact Form & API**: Full-stack message submission with Express backend, JSON persistent store, copy-to-clipboard contact shortcuts, and optional Nodemailer email notifications.
- **SEO & Social Graph Ready**: OpenGraph cards, Twitter cards, semantic HTML5, `sitemap.xml`, `robots.txt`, and JSON-LD `Person` schema markup.
- **Dark / Light Mode**: Smooth theme toggling with `localStorage` persistence and system color preference fallback.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations & Effects**: [Framer Motion](https://www.framer.com/motion/) & [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)

### Backend & Storage
- **Runtime & Server**: [Node.js](https://nodejs.org/) & [Express.js](https://expressjs.com/)
- **Data Persistence**: JSON Document Store (`server/data/messages.json`)
- **Email Dispatch**: [Nodemailer](https://nodemailer.com/) (Optional SMTP hook)

---

## 📂 Project Structure

```
D:\kidus-portfolio\
├── server/
│   ├── data/
│   │   └── messages.json        # Persistent contact message store
│   └── server.js                # Express API (Contact, Health, Admin endpoints)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Responsive header with theme toggle
│   │   ├── Hero.jsx             # Hero section with animated typewriter
│   │   ├── About.jsx            # Education timeline & coursework
│   │   ├── Skills.jsx           # Interactive skills filter & search
│   │   ├── Projects.jsx         # Project cards with tag filters
│   │   ├── ProjectModal.jsx     # Deep-dive architecture modal
│   │   ├── Leadership.jsx       # Extracurricular & leadership cards
│   │   ├── ResumeViewer.jsx     # ATS resume preview & PDF generator
│   │   ├── Contact.jsx          # Contact form with backend persistence
│   │   └── Footer.jsx           # Footer & back-to-top navigation
│   ├── data/
│   │   └── portfolioData.js     # Resume content & data records
│   ├── App.jsx                  # Main application orchestrator
│   ├── index.css                # Tailwind directives & print styles
│   └── main.jsx                 # React root renderer
├── public/
│   ├── favicon.svg              # Brand icon
│   ├── robots.txt               # Crawler directives
│   └── sitemap.xml              # SEO search map
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

---

## 🚀 Getting Started Locally

### 1. Prerequisites
Ensure you have **Node.js** (v18+) and **npm** installed.

### 2. Installation
Open PowerShell or Terminal inside the project directory:

```powershell
cd D:\kidus-portfolio
npm install
```

### 3. Run Development Servers

To run **both the React frontend (port 3000) and Express backend (port 5000)** simultaneously:

```powershell
npm run dev:all
```

Or run frontend only:
```powershell
npm run dev
```

Visit **`http://localhost:3000`** in your browser.

---

## 🧪 Production Build & Deployment

### 1. Production Build
```powershell
npm run build
```
This produces an optimized static build in the `dist/` directory.

### 2. Run Production Server
```powershell
npm run server
```
The Express server will automatically serve both the `/api/*` endpoints and the static `dist/` frontend on port 5000.

### 3. Deploy to Vercel / Netlify / Render / GitHub Pages

#### Option A: Vercel (Recommended for React)
1. Push your repository to GitHub.
2. Go to [Vercel](https://vercel.com/) and click **"Import Project"**.
3. Framework Preset: **Vite**.
4. Click **Deploy**.

#### Option B: Netlify
1. Drag and drop the `dist/` folder onto [Netlify Drop](https://app.netlify.com/drop), or connect your GitHub repository.
2. Build command: `npm run build`, Publish directory: `dist`.

#### Option C: Render (Full-Stack Frontend + Backend)
1. Create a **Web Service** on [Render](https://render.com/).
2. Build Command: `npm install && npm run build`
3. Start Command: `node server/server.js`

---

## 📬 Contact API Endpoints

- `POST /api/contact` — Submits a contact inquiry.
- `GET /api/contact/messages` — Retrieves stored messages.
- `GET /api/health` — Checks backend health status.

---

## 👤 Author

**Kidus Terefe**
- **Email**: [kidusterefee@gmail.com](mailto:kidusterefee@gmail.com)
- **Phone**: [+251949824126](tel:+251949824126)
- **Location**: Addis Ababa, Ethiopia
- **LinkedIn**: [linkedin.com/in/kidus-terefe](https://linkedin.com/in/kidus-terefe)
- **GitHub**: [github.com/kidusterefe](https://github.com/kidusterefe)
