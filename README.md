<div align="center">

# ✦ Rittergeistworks ✦

**A sleek, dark graphite personal portfolio crafted with React 19, Vite, Tailwind CSS v4, and Lenis.**

[![React](https://img.shields.io/badge/React-19.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![pnpm](https://img.shields.io/badge/pnpm-v11-F69220?style=for-the-badge&logo=pnpm&logoColor=white)](https://pnpm.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-zinc?style=for-the-badge)](LICENSE)

[Live Preview](https://rittergeistworks.vercel.app) • [Report Bug](https://github.com/Padeswara/rittergeistworks/issues) • [Contact](https://discord.gg/nx7KrkSXB4)

</div>

---

## 🌟 Highlights

- **Minimalist Dark Aesthetic**: Designed with an ultra-clean graphite palette (`#18181b`), crisp subtle borders, and Syne + Poppins typography.
- **Dual-Orbit Tech Stack Animation**: Continuous counter-rotating orbital system built entirely in pure CSS (`@property --orbit-angle`) with upright icons and brand-specific hover glows.
- **Interactive Pixel Ruler Scrollbar**: Custom on-screen ruler measuring real-time scroll offset in pixels with auto-hiding indicator needle and zero-overhead direct DOM updates.
- **Buttery-Smooth Inertia Scrolling**: Powered by [Lenis](https://github.com/darkroomengineering/lenis) on desktop, paired with untouched 120Hz native momentum scrolling on mobile touchscreens.
- **Modular Project Showcase**: Dynamic project catalog with categorized tech stack badges, deep-linked detail pages (`/projects/:slug`), and lazy-loaded route chunks.
- **Unified Icon System**: 100% consistent icons powered exclusively by `react-icons`.

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend Framework** | React 19, React DOM |
| **Bundler & Dev Server** | Vite 8 with HMR |
| **Styling & Theme** | Tailwind CSS v4 (`@tailwindcss/vite`, CSS theme variables) |
| **Routing** | React Router v7 (Lazy loaded routes & scroll restoration) |
| **Smooth Scroll** | Lenis v1.3 |
| **Icons** | React Icons (`si` Simple Icons & `lu` Lucide Icons) |
| **Linter** | Oxlint |
| **Package Manager** | pnpm |

---

## 📂 Project Structure

```text
rittergeistworks/
├── public/                 # Static assets & favicon
├── src/
│   ├── assets/             # Brand logos & graphics
│   ├── components/         # Reusable UI components
│   │   ├── ui/             # Micro-components (ProjectLinks, etc.)
│   │   ├── Navbar.jsx      # Animated responsive header
│   │   ├── Footer.jsx      # Clean minimal footer
│   │   ├── RulerScrollbar.jsx # Real-time pixel ruler scrollbar
│   │   └── SmoothScroll.jsx   # Lenis wrapper & mobile optimizer
│   ├── data/
│   │   └── projects.js     # Structured project portfolio data
│   ├── pages/
│   │   ├── LandingPage.jsx       # Main single-page portfolio
│   │   └── ProjectDetailPage.jsx # Asynchronously loaded detail view
│   ├── sections/
│   │   ├── Hero.jsx        # Dual-orbit tech showcase & intro
│   │   ├── About.jsx       # Bio, statistics & placeholder visual
│   │   ├── Projects.jsx    # Responsive work grid
│   │   └── Contact.jsx     # Form & social links
│   ├── App.jsx             # Top-level routing & layout framing
│   ├── index.css           # Tailwind v4 theme, fonts & keyframes
│   └── main.jsx            # Application entry point
├── index.html              # HTML shell & Google Fonts preconnect
├── package.json
└── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v20.x or higher
- **pnpm** v9+ (or v11+)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Padeswara/rittergeistworks.git
   cd rittergeistworks
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```
   > *Note for Windows PowerShell:* If script execution policy is restricted, use `pnpm.cmd install`.

3. **Start the local development server:**
   ```bash
   pnpm dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5173` to see the site live.

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Starts Vite local development server with hot-module replacement |
| `pnpm build` | Compiles production bundle with route-level code splitting into `dist/` |
| `pnpm preview` | Serves the production build locally for verification |
| `pnpm lint` | Runs ultra-fast linting using Oxlint |

---

## 🤝 Connect & Socials

- **GitHub**: [@Padeswara](https://github.com/Padeswara)
- **Discord**: [Join the Community](https://discord.gg/nx7KrkSXB4)
- **Website**: [rittergeistworks.vercel.app](https://rittergeistworks.vercel.app)

---

<div align="center">

Crafted with care by **Padeswaraa** © 2026. All rights reserved.

</div>
