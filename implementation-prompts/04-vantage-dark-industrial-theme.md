# Change Point 4 — Vantage Dark Industrial Theme Throughout Application

## Prompt

Apply a Vantage-inspired dark industrial design system to **every page** of the application: Landing page, Login, Signup, Onboarding, Overview Dashboard, Waste Management, IoT Monitoring, AI Analysis, Conversion Pathways, Digital Twin, Industry Matching, Analytics, Reports, and Settings.

### Design
- Near-black backgrounds with charcoal and dark-green surfaces
- Bright lime-green primary buttons and active states
- Emerald green for IoT and sustainability indicators
- Large modern typography
- Minimal layouts with generous spacing
- Thin technical borders and subtle hover animations
- Industrial point-cloud, factory and energy-flow visualizations
- Premium, futuristic industrial SaaS appearance

### Color Tokens
- Background: `#080D0D`
- Surface: `#111918`
- Secondary surface: `#192321`
- Primary accent: `#C4F45D`
- Secondary accent: `#35D6A0`
- Text: `#F4F7F3`
- Muted text: `#929D98`
- Border: `#29342F`

### Important
- Inspect existing codebase before modifying
- Preserve existing functionality and Firebase integrations
- Use consistent design tokens across every page
- Make all pages responsive
- Use realistic industrial illustrations and meaningful charts
- Avoid generic dashboard templates
- Do not copy Vantage branding, logo, text or proprietary assets
- Maintain accessibility and readable contrast
- Apply to the complete application, not only the landing page

## Files to Read

- `co2/src/app/globals.css` — current CSS variables (lines 1-49)
- `co2/src/app/dashboard/layout.tsx` — dashboard shell (lines 1-94)
- `co2/src/components/layout/Sidebar.tsx` — nav + brand (191 lines)
- `co2/src/components/layout/TopBar.tsx` — top bar (138 lines)
- `co2/src/app/login/page.tsx` — login page (345 lines)
- `co2/src/app/dashboard/page.tsx` — overview dashboard (1092 lines)
- `co2/src/app/dashboard/digital-twin/page.tsx` — digital twin (345 lines)
- `co2/src/app/dashboard/monitoring/page.tsx` — IoT monitoring (217 lines)
- `co2/src/app/dashboard/revenue/page.tsx` — revenue (105 lines)
- Plus remaining dashboard pages: waste-streams, conversions, products, environmental, compliance, ai-companion, reports, import, iot-devices, settings

## Files to Create / Modify

- `co2/src/app/globals.css` — define all CSS custom properties (color tokens, fonts, radii, spacing)
- All dashboard page files listed above
- `co2/src/components/layout/Sidebar.tsx`
- `co2/src/components/layout/TopBar.tsx`
- `co2/src/app/login/page.tsx`

## Constraints

- Consistent design tokens across every page
- All pages responsive
- No Vantage proprietary branding
