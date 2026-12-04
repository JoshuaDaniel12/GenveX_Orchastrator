# Change Point 2 — Add the Project Logo

## Prompt

Replace the SVG-based `Logo` component with your image file `logo.png.jpeg`. Use the image consistently on the landing page, login page, and sidebar brand. Do not display any team name or additional project branding.

## Files to Read

- `co2/src/components/ui/Logo.tsx` — SVG logo component (31 lines)
- `co2/src/app/login/page.tsx` — uses `<Logo size={28} />` at line 86
- `co2/src/components/layout/Sidebar.tsx` — uses `<Logo size={18} />` at line 100

## Files to Create / Modify

- `co2/src/components/ui/Logo.tsx` — replace SVG with `` pointing to the logo
- `C:\Users\cscs_\Downloads\GenveX_Orchastrator\logo.png.jpeg` — copy into `co2/public/` (e.g. `co2/public/logo.png`)
- `co2/src/app/login/page.tsx` — verify image usage
- `co2/src/components/layout/Sidebar.tsx` — verify image usage

## Constraints

- No team name or additional project branding
- Logo must be used consistently across landing page, login, and sidebar
