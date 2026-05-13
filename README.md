# Cartolinks Dashboard UI — Frontend Internship Assessment

A modern SaaS dashboard UI built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**, submitted as part of the Cartolinks Solutions Frontend Developer Internship assessment.

---

## Overview

This project demonstrates the implementation of a well-structured AI tools dashboard interface. The focus was on component architecture, responsive layout, theming, and smooth user experience — the kind of frontend decisions that matter in a real product environment.

The goal of this project was to recreate a complex, real-world UI while maintaining clean architecture, scalability, and a polished user experience.

The UI presents a suite of AI-powered creative tools (image generation, video, editing, enhancement, etc.) organised into clear, scannable sections with a polished dark-first aesthetic.

---

## 🔗 Live Demo

https://cartolinks-dashboard-ui.vercel.app/

---

## Features

- **Dark / Light mode** — toggle persisted via `localStorage`, applied at the root level without flash
- **Responsive layout** — fluid grid designed for desktop and larger screens
- **Hero carousel** — auto-advances every 6 seconds; supports manual navigation with arrow controls and dot indicators
- **Tool grid sections** — Generate, Edit, and Explore sections built with reusable card components
- **Smooth transitions** — CSS-driven animations on slide changes and card hover states
- **CSS variable theming** — all colours defined as custom properties for instant, consistent theme switching

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 14.x | App Router, SSR, routing |
| TypeScript | 5.x | Type safety across all components |
| Tailwind CSS | 3.x | Utility-first styling |
| Lucide React | 0.383.x | Consistent iconography |

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Build & Deploy

```bash
npm run build    # Production build
npm start        # Serve production build
```

**Deploy to Vercel** — push to GitHub, import the repo at [vercel.com](https://vercel.com), and deploy with zero configuration.

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout — font setup, ThemeProvider wrapper
│   ├── page.tsx            # Home page — composes all sections
│   └── globals.css         # CSS custom properties, base styles, scrollbar
├── components/
│   ├── layout/
│   │   └── Navbar.tsx      # Top nav — logo, icon rail, theme toggle, avatar
│   ├── sections/
│   │   ├── HeroCarousel.tsx     # Auto-playing carousel with slide animations
│   │   ├── GenerateSection.tsx  # Primary tool cards grid
│   │   └── ExtraSections.tsx    # Edit & Explore secondary sections
│   └── ui/
│       └── ThemeProvider.tsx    # React context for dark/light mode state
```

---

## Key Frontend Decisions

**Component isolation** — each section is a self-contained component with its own data, making it easy to swap content or extend without touching other parts of the layout.

**CSS variables over Tailwind tokens for theming** — using `var(--bg)`, `var(--text)`, etc. at the `:root` level means the entire theme switches in one class toggle on `<html>`, avoiding the hydration flicker common with other approaches.

**Carousel timing** — the 6-second auto-advance interval is cleared and reset on manual interaction to prevent jarring mid-slide jumps.

**Hover-reveal actions** — tool card "Open" buttons are hidden by default and revealed on group hover, keeping the grid clean while remaining fully interactive. 