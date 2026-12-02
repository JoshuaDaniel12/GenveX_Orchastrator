# Authentication & Security

---

## 1. User Authentication Flow

1. **Public Registration:** An industry submits organization details via `POST /api/v1/organizations` (status = `pending`).
2. **Approval:** Super Admin reviews and sets status = `approved`, activating the initial `Industry Admin` account.
3. **Team Invitations:** Industry Admin invites `Operator` and `Viewer` users within their organization.
4. **Login:** User submits credentials to `POST /api/v1/auth/login` (or authenticates via Firebase Auth) and receives a short-lived access JWT + refresh token.
5. **Password Reset:** Time-limited, single-use reset token delivered via email; passwords hashed with `argon2` or `bcrypt`.

---

## 2. Device Authentication (ESP32)

- Each physical ESP32 node (`co2-node-01`, `teg-node-01`) receives a unique per-device secret token upon registration.
- The backend stores only a **SHA-256 / Argon2 hash** of the token (`token_hash`).
- ESP32 sends `X-Device-Token: <token>` over HTTPS (stored in local `secrets.h`, **never committed to Git**).
- Frontend clients **never** hold device ingestion tokens or database admin keys.

---

## 3. Authorization Middleware

Every protected route runs:
1. `authenticate_user` — Validates JWT signature & expiry.
2. `require_role([...])` — Checks user role against the RBAC matrix.
3. `enforce_org_scope` — Appends `WHERE organization_id = current_user.organization_id` unless `role == super_admin`.
