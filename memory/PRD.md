# PRD — Simbo Scrollytelling Landing Page

## Problem Statement (original)
Highly interactive scrollytelling landing page for financial mobile app "Simbo" (SIMBO — Simpanan Bangunarta Online, PT BPR Bangunarta). Core app features: cek saldo, deposito, mutasi rekening. Aesthetic: modern, trustworthy, dynamic — deep financial blue + mint/neon green accents, glassmorphism, GSAP ScrollTrigger scroll-bound animations, responsive SVG, hover physics on buttons. 5-stage journey: Hero (phone lights up, symbols gravitate) → Saldo Real-Time (phone left, chart sprouts, count-up) → Deposito (dark vault bg, golden tree, auto slider 1→12 bln) → Mutasi (top-down phone, transaction stream, tags→folders) → CTA (radar pulse, download buttons, email waitlist).

## User Choices
- Content language: Bahasa Indonesia
- Branding: follow existing Simbo app screenshots exactly (deep blue #2b3f87, dove logo, mint accent)
- Email capture form stored in MongoDB
- Download buttons: placeholder (#)

## Architecture
- Frontend: React + GSAP ScrollTrigger (pinned 620vh wrapper, scrub timeline) + Framer Motion micro-interactions + Tailwind + glassmorphism. Fonts: Cabinet Grotesk / Satoshi / JetBrains Mono.
- Backend: FastAPI — POST/GET `/api/waitlist` (email, dedup 409, EmailStr validation) → MongoDB `waitlist` collection.
- Key files: `frontend/src/sections/ScrollyTelling.jsx` (master GSAP timeline), `CTASection.jsx`, `Footer.jsx`, `components/PhoneMockup.jsx` (CSS phone with 3 screens: dashboard/deposito/mutasi), `GrowthChart.jsx`, `GoldenTree.jsx`, `MutasiStream.jsx`, `Navbar.jsx`, `DoveLogo.jsx`.

## Implemented (2026-06)
- 5-stage pinned scrollytelling with phone x/rotate/scale choreography, screen crossfades, bg dark transition (verified by testing agent, 100% pass)
- Saldo count-up to Rp 100.000.000, glowing SVG growth chart draw, pie donut
- Deposito: golden tree grow, auto slider 1→12 bln, return count-up +Rp 3.000.000
- Mutasi: transaction card river, tags sorting into colored folders
- CTA: radar pulse, App Store/Google Play buttons (#), floating phone, email waitlist form (toast success/duplicate)
- Footer with OJK & LPS badges; reduced-motion handled (full experience, no smoothing); gsap.ticker rAF scroll driver (no ScrollTrigger)
- Official dove logo image applied everywhere (navbar, footer, phone, CTA); deposito phone screen redesigned to match app's light design language (blue gradient card, tenor chips, projection chart, maturity total)

## Backlog
- P1: Unique index on waitlist email (race-safe dedup); store created_at as BSON date
- P1: Deeper mobile-specific scrollytelling polish (<1024px panel overlays)
- P2: Rate limiting on waitlist endpoint; real store URLs when available
- P2: Admin view for waitlist entries

## Next Tasks
- Replace placeholder store links when app is published
- Optional: SEO meta tags / OG image for shareability
