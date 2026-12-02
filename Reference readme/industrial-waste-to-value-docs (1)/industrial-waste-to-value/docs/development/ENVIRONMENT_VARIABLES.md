# Environment Variables

Never commit `.env` or `secrets.h` files to version control. Maintain `.env.example` templates with placeholder keys only.

---

## 1. Backend (`.env`)

| Variable | Description | Example |
|---|---|---|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql+asyncpg://user:pass@localhost:5432/wastetovalue` |
| `JWT_SECRET_KEY` | Signing key for user JWTs | `change-me-in-production` |
| `JWT_EXPIRE_MINUTES` | Access token lifetime | `60` |
| `AI_PROVIDER_API_KEY` | LLM provider key for AI insights | `sk-...` |
| `CORS_ORIGINS` | Allowed frontend origins | `http://localhost:5173` |
| `DEVICE_STALE_SECONDS` | Threshold for stale telemetry alert | `15` |
| `DEVICE_OFFLINE_SECONDS` | Threshold for offline device status | `60` |

---

## 2. Frontend (`.env.local`)

| Variable | Description | Example |
|---|---|---|
| `VITE_API_BASE_URL` | Backend REST API URL | `http://localhost:8000/api/v1` |
| `VITE_WS_BASE_URL` | Backend WebSocket URL | `ws://localhost:8000/ws` |
| `VITE_DEMO_MODE` | Enable labelled demo fallback | `false` |

---

## 3. Firmware (`secrets.h`)

- `WIFI_SSID`
- `WIFI_PASSWORD`
- `TELEMETRY_ENDPOINT_URL`
- `DEVICE_ID` (`co2-node-01` or `teg-node-01`)
- `DEVICE_TOKEN`
