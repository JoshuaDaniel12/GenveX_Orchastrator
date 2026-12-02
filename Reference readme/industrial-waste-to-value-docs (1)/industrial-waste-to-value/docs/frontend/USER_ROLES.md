# User Roles & Permissions (RBAC)

Every authenticated user belongs to an organization (`organization_id`), except the platform-wide **Super Admin**. All permissions are enforced on the backend; frontend route guards are for UX only.

---

## 1. Role Matrix

| Capability | Super Admin | Industry Admin | Operator | Viewer / Jury |
|---|:---:|:---:|:---:|:---:|
| Approve / suspend organizations | ✅ | ❌ | ❌ | ❌ |
| Manage platform-wide conversion pathways | ✅ | ❌ | ❌ | ❌ |
| View global audit logs & platform analytics | ✅ | ❌ | ❌ | ❌ |
| Manage own organization profile & team | ✅ | ✅ | ❌ | ❌ |
| Invite Operators / Viewers to own org | ✅ | ✅ | ❌ | ❌ |
| Register / edit waste streams (own org) | ✅ | ✅ | ❌ | ❌ |
| Register / assign IoT devices | ✅ | ✅ (own org) | ❌ | ❌ |
| View live telemetry & charts | ✅ (all) | ✅ (own org) | ✅ (assigned) | ✅ (approved demo) |
| Start / stop approved demo sessions | ✅ | ✅ | ✅ (assigned) | ❌ |
| Acknowledge alerts / report sensor faults | ✅ | ✅ | ✅ (assigned) | ❌ |
| Run Virtual Lab simulations | ✅ | ✅ | 👁️ (view) | 👁️ (view) |
| Propose / accept industry resource matches | ✅ | ✅ (own org) | ❌ | ❌ |
| Export reports | ✅ | ✅ (own org) | ❌ | 👁️ (demo only) |

---

## 2. Security & Isolation Rules

1. **Tenant Isolation:** Industry Admins and Operators can only query `waste_streams`, `devices`, `telemetry`, `simulation_runs`, and `resource_matches` belonging to their `organization_id`.
2. **Device Scoping:** Operators can only view and manage sessions for devices explicitly assigned to them.
3. **Jury / Viewer Mode:** Strictly read-only. Must hide private organization financials/contacts and contain zero device-control buttons.
4. **Auditability:** All role changes, org approvals, pathway edits, and session controls are written to `audit_events`.
