# Change Point 1 — Add a Landing Page Before Login

## Prompt

Create a landing page that sits before login. When an unauthenticated user visits `/`, they should see the landing page (not be redirected straight to `/login`). Add two hero buttons: "Explore Platform" and "Launch Dashboard". "Launch Dashboard" should route to `/login`; "Explore Platform" can scroll to sections or navigate toward onboarding/select-industry after auth. Preserve the existing Firebase auth redirect logic for authenticated users.

## Files to Read

- `co2/src/app/page.tsx` — current root page (just redirects to `/login` or `/select-industry`, lines 7-56)
- `co2/src/app/layout.tsx` — root layout (lines 11-27), check how routes are structured
- `co2/src/app/login/page.tsx` — existing login page (345 lines), to preserve auth flow
- `co2/src/app/globals.css` — current CSS variables (lines 1-49)

## Files to Create / Modify

- `co2/src/app/page.tsx` — make root the landing page (or add `co2/src/app/landing/page.tsx`)
- `co2/src/app/layout.tsx` — if a separate `/landing` route group is needed

## Constraints

- Do not modify Firebase auth integrations
- Preserve existing redirect behavior for authenticated users
- Keep the change isolated to the root/landing route
