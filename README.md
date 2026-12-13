# Cyber foundations

A free, interactive, step-by-step cybersecurity course. Nine modules (networking, operating systems, web security, identity and access, threats, defence, governance, scripting, hands-on practice), each with animated diagrams, real-world cases, a simulated hands-on lab and a quiz. Works on phones, tablets and desktops.

## Tech
- Next.js (App Router) + TypeScript, deployed on Vercel
- All pages are pre-rendered static pages; progress is saved in the browser (localStorage)
- Labs are simulations that run in the browser: nothing real is scanned or attacked
- Security headers (CSP, HSTS, frame blocking and more) in `next.config.mjs`

## Project layout
- `lib/content.js`: all lessons, diagrams, glossary and quiz questions
- `lib/labs.js`: the nine hands-on labs
- `components/`: lesson player, quiz, lab host, header, footer, glossary pop-up
- `app/`: pages (home, lessons, glossary, review)

## Run it locally (optional)
1. Install Node.js 20 or newer from nodejs.org
2. `npm install`
3. `npm run dev`, then open http://localhost:3000

## Roadmap
- Phase 1: Next.js site, responsive lesson player, all 9 modules (this version)
- Phase 2: content polish and new modules
- Phase 3: games (phishing swipe, firewall puzzle, SOC shift and more), scenarios, fun facts
- Phase 4: optional sign-in with Supabase, progress sync, badges, leaderboard
- Phase 5: offline/installable app, accessibility and security hardening, launch
