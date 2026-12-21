# Kabeer — Developer Portfolio

A high-performance, responsive personal portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **GSAP**. Designed with a minimal monochrome aesthetic (light/dark mode), smooth scroll-driven horizontal carousels, and seamless category filtering.

## Live Demo

- **Portfolio:** https://your-portfolio-link.vercel.app

---

## Tech Stack

- **Frontend:** React, Vite
- **Styling:** Tailwind CSS (CSS custom properties for instant light/dark monochrome theme switching)
- **Animations:**
  - **Framer Motion:** Scroll reveals (`whileInView`), sliding active tab pills (`layoutId`), and smooth grid filtering (`AnimatePresence`)
  - **GSAP (`ScrollTrigger`):** Pinned horizontal project carousel with layout-preserving filter transitions
- **Icons:** Lucide React, React Icons
- **Integrations:** Web3Forms (contact form email delivery), WhatsApp API (`wa.me` direct chat), PDF Resume download

---

## Features

- **Minimal Monochrome Theme:** Crisp light & dark mode (Vercel/Linear-inspired palette) with subtle metallic silver-zinc gradients.
- **Smooth Categorization:** Animated tab switching and layout transitions across both **Skills** and **Projects** sections.
- **GSAP Horizontal Project Carousel:** Scroll-driven horizontal showcase that pins the viewport, scrolls through projects smoothly, and resumes normal vertical scrolling at the end.
- **Scroll-Slip-Free Filtering:** Safely resets and kills/refreshes GSAP `ScrollTrigger` pin spacers on category change so the page never jumps or slips.
- **Direct CTAs:** Prominent Resume/CV download button, direct WhatsApp chat links, and one-click email clipboard copy.
- **Fully Responsive:** Adaptive layouts and smooth mobile navigation drawer.

---

## Project Structure

```text
src/
├── components/
│   ├── common/
│   │   ├── Navbar.jsx          # Sticky header, theme toggle, resume CTA, mobile drawer
│   │   └── ScrollReval.jsx     # Reusable Framer Motion scroll-reveal wrapper
│   ├── hero/
│   │   └── Hero.jsx            # Availability status, gradient headline, CTAs & device preview
│   ├── skills/
│   │   └── Skills.jsx          # Categorized & animated skill matrix
│   ├── projects/
│   │   └── Projects.jsx        # GSAP ScrollTrigger horizontal carousel + filters
│   ├── experience/
│   │   └── Experience.jsx      # Education & learning timeline
│   └── contact/
│       └── Contact.jsx         # Web3Forms integration, WhatsApp card & email copy
├── data/
│   └── PortfolioData.js        # Centralized data (personal info, skills, projects, education)
├── index.css                   # Tailwind setup & monochrome CSS theme tokens
└── App.jsx
public/
└── resume.pdf                  # Resume file served at /resume.pdf
```

---

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/kabeerfaisal/Portfolio.git
   cd Portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Update your personal data**
   - Edit `src/data/PortfolioData.js` with your name, bio, email, WhatsApp number (international format without `+` or spaces), GitHub/LinkedIn links, skills, projects, and education.
   - Place your resume PDF at `public/resume.pdf`.

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

---

## License

MIT License — feel free to use and customize for your own portfolio.