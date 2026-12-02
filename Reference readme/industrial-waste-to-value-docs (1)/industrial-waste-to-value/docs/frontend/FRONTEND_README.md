# Frontend Architecture & Structure

The frontend is a single unified React + TypeScript + Tailwind CSS application supporting public pages, role-based workspaces, Live IoT Lab, Virtual Industrial Lab, and Jury Mode.

---

## 1. Directory Structure

```text
frontend/
├── public/
│   ├── images/
│   └── icons/
├── src/
│   ├── app/
│   │   ├── (public)/          # Landing, About, Pathways, Network, Contact
│   │   ├── (auth)/            # Login, Register Org, Forgot/Reset Password
│   │   ├── admin/             # Super Admin workspace
│   │   ├── industry/          # Industry Admin workspace
│   │   ├── operator/          # Operator workspace
│   │   └── viewer/            # Jury / Viewer read-only presentation mode
│   ├── components/
│   │   ├── layout/            # Sidebar, Topbar, RoleGuard
│   │   ├── dashboard/         # KPI cards with provenance badges
│   │   ├── charts/            # Time-series & comparison charts
│   │   ├── diagrams/          # React Flow process diagrams
│   │   ├── forms/             # Waste stream & experiment builders
│   │   └── status/            # Online/Offline/Stale/Simulated badges
│   ├── features/              # Domain-scoped hooks & state
│   ├── services/              # API client, WebSocket/realtime listeners
│   ├── types/                 # Shared TypeScript interfaces
│   └── styles/
└── package.json
```

---

## 2. Core Workspaces & Routes

| Route Prefix | Role Access | Key Pages |
|---|---|---|
| `/` `/about` `/pathways` | Public | Landing, Problem/Solution, Pathway Showcase, Login/Register |
| `/admin/*` | Super Admin | Overview, Organizations, Users, Devices, Pathways, Audit Logs |
| `/industry/*` | Industry Admin | Overview, Waste Management, Live Lab, Virtual Lab, AI Insights, Matching, Reports, Team |
| `/operator/*` | Operator | Assigned Devices, Live Sensor Monitoring, Active Batch, Alerts, Maintenance |
| `/viewer/*` | Viewer / Jury | Full-screen Live Prototypes, CO₂ Digital Twin, TEG Demo, Impact Summary |

---

## 3. Live Dashboard Behaviour

- **Real-time updates:** Subscribe to `/ws/modules/co2`, `/ws/modules/teg`, and `/ws/alerts`.
- **Stale data detection:** Derive device status (`Online`, `Stale`, `Offline`) from `last_seen_at` against a configurable timeout (e.g., >15s = Stale, >60s = Offline). Never show green "Online" just because the browser tab is open.
- **VR Industry Lab (`/industry/vr-lab`, `/viewer/vr-lab`):** 3D/WebXR scene displaying physical IoT nodes (`MEASURED`) alongside virtual conversion units (`SIMULATED`), with mouse/keyboard fallback when no VR headset is attached.
- **Multi-Currency Switcher:** Global and report-level currency selector (`INR`, `USD`, `EUR`, `GBP`, `JPY`) displaying converted indicative figures with FX rate timestamp.
- **Demo Mode Banner:** If running with sample/fallback data, display a persistent top banner: `DEMO DATA MODE — Not Live Hardware Telemetry`.
