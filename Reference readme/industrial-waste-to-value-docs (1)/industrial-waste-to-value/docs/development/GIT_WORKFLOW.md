# Git Workflow & Collaboration Rules

---

## 1. Branching Strategy

- `main`: Always demo-ready and protected.
- `dev`: Integration branch for completed features.
- Feature branches: `feat/<module>-<short-name>` (e.g., `feat/iot-teg-ingestion`, `feat/ui-jury-mode`).
- Fix branches: `fix/<issue-short-name>`.

---

## 2. Commit Message Convention

Use Conventional Commits:
- `feat(iot): add MAX6675 thermocouple fault detection`
- `fix(api): reject negative CO2 ppm values`
- `docs(schema): update simulation_runs JSONB fields`

---

## 3. Documentation Sync Rule

Treat `docs/` as the **single source of truth**. Any PR that changes an API endpoint, database table, telemetry JSON field, or hardware pinout must update the corresponding file in `docs/` in the same PR.
