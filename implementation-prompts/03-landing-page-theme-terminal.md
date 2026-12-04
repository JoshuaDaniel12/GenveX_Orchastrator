# Change Point 3 — Landing Page Theme: Futuristic Terminal

## Prompt

Build a premium, futuristic, terminal-inspired animated landing page for **GENVEX**.

### Branding
- Website name: GENVEX
- Do not display any team name or additional project branding
- Tagline: "Turning Industrial Waste Into Valuable Resources."

### Visual Theme
- Full-screen near-black background (`#050907`)
- Neon lime green (`#75FF65`) and emerald green accents
- Monospace typography mixed with modern bold typography
- Minimal, premium, futuristic industrial-tech aesthetic
- Subtle green glow effects and thin borders

### Hero Animation
1. Small terminal navigation bar at top with animated labels: `GENVEX`, `LIVE SYSTEM`, `AI ENGINE`, `DIGITAL TWIN`.
2. Left side: large animated headline — "Waste In." / "Intelligence On." / "Value Out."
3. Below headline: terminal window with typing animation showing these commands in order:
   - `$ genvex initialize`
   - `> Scanning industrial waste streams...`
   - `> Analyzing waste composition...`
   - `> AI identifying conversion pathways...`
   - `> Digital Twin simulation ready.`
   - `> Resource recovery opportunities detected.`
4. Right side: Three.js / React Three Fiber 3D industrial waste visualization — particles of industrial waste transforming into glowing green resource particles, with connected digital network lines and subtle data streams.
5. Small live system indicator: pulsing green dot + text `SYSTEM ONLINE`.

### Additional Animations
- Smooth terminal typing and blinking cursor
- Floating green particles
- Subtle scanning-line effects
- Animated data connections
- Smooth entrance transitions
- Mouse-responsive visual effects
- Smooth scrolling between sections

### Hero Buttons
- `Explore Platform`
- `Launch Dashboard`

### Technical Requirements
- Responsive web application (desktop, tablet, mobile)
- Use React + Tailwind CSS (add to existing Next.js app)
- Use Framer Motion for smooth animations
- Use Three.js / React Three Fiber for the 3D visual (already installed)
- Optimize animations for performance
- Do not look like a generic SaaS template
- Keep terminal aesthetic consistent throughout the landing page

## Files to Read

- `co2/package.json` — check installed deps (Tailwind and Framer Motion are NOT currently installed; Three.js and React Three Fiber ARE installed)
- `co2/src/app/page.tsx` — current root page structure
- `co2/src/app/layout.tsx` — root layout

## Files to Create / Modify

- `co2/package.json` — add `tailwindcss`, `framer-motion`, `tailwindcss-animate`; add postcss config
- New: `co2/src/app/landing/page.tsx` (or modify `co2/src/app/page.tsx` to be the landing page)
- New: `co2/src/components/landing/TerminalHero.tsx`
- New: `co2/src/components/landing/TerminalNav.tsx`
- New: `co2/src/components/landing/TypingTerminal.tsx`
- New: `co2/src/components/landing/ParticleField.tsx` (Three.js visualization)
- New: `co2/src/components/landing/LiveSystemIndicator.tsx`

## Constraints

- Terminal aesthetic must be consistent throughout the landing page
- Not a generic SaaS template
