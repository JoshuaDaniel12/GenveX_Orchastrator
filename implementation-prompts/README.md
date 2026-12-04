# GenveX Orchestrator — Implementation Prompts

This folder contains the implementation prompts and file references for the 6 planned change points. No source code has been modified. These prompts are intended to be handed to a developer/agent to implement one change point at a time.

## Change Points

| # | Change | File |
|---|--------|------|
| 1 | Add a landing page before login | `01-landing-page-before-login.md` |
| 2 | Add the project logo | `02-add-logo.md` |
| 3 | Landing page theme — futuristic terminal | `03-landing-page-theme-terminal.md` |
| 4 | Vantage dark industrial theme throughout app | `04-vantage-dark-industrial-theme.md` |
| 5 | Strip mock data, use Firebase/IoT data | `05-strip-mock-data-firebase-iot.md` |
| 6 | Realistic industrial digital twin simulation | `06-realistic-digital-twin.md` |

## Framework Note

The application (`co2/`) is **Next.js 16.3.1 (App Router)**, not Vite. Confirmed installed: `three`, `@react-three/fiber`, `@react-three/drei`, `firebase`, `zustand`, `recharts`, `lucide-react`. **Not installed:** `tailwindcss`, `framer-motion`. The landing page should be built inside Next.js (adding Tailwind + Framer Motion) rather than as a separate Vite app, to preserve Firebase auth session sharing and routing.

Logo asset: `C:\Users\cscs_\Downloads\GenveX_Orchastrator\logo.png.jpeg` (copy into `co2/public/`).

Repository: https://github.com/JoshuaDaniel12/GenveX_Orchastrator
