# Database Schema

Designed for **PostgreSQL** (with `JSONB` for flexible telemetry and pathway schemas). Every organization-owned table includes `organization_id` for strict multi-tenant isolation.

---

## 1. Entity Relationship Overview

```text
organizations
  ├── users (role, organization_id)
  ├── waste_stream_profiles
  ├── devices
  │     ├── sensor_readings (raw_payload, normalised_values, quality_status)
  │     ├── iot_experiment_sessions
  │     └── alerts
  ├── simulation_runs (pathway_id, model_version, inputs, outputs, assumptions)
  └── resource_matches (producer_org_id, receiver_org_id, verification_status)
```

---

## 2. Core Tables

### `organizations`
| Column | Type | Notes |
|---|---|---|
| `id` | UUID (PK) | |
| `name` | VARCHAR(255) | Formal organization name |
| `industry_type` | VARCHAR(100) | e.g., Cement, Steel, Chemical |
| `location` | VARCHAR(255) | City / Industrial zone |
| `status` | ENUM | `pending`, `approved`, `suspended`, `rejected` |
| `created_at` | TIMESTAMPTZ | |

### `users`
| Column | Type | Notes |
|---|---|---|
| `id` | UUID (PK) | |
| `organization_id` | UUID (FK, nullable) | Null only for `super_admin` |
| `name` | VARCHAR(255) | |
| `email` | VARCHAR(255) UNIQUE | |
| `password_hash` | TEXT | Managed securely (bcrypt/argon2) |
| `role` | ENUM | `super_admin`, `industry_admin`, `operator`, `viewer` |
| `is_active` | BOOLEAN | |
| `created_at` | TIMESTAMPTZ | |

### `devices`
| Column | Type | Notes |
|---|---|---|
| `id` | UUID (PK) | |
| `organization_id` | UUID (FK) | |
| `device_code` | VARCHAR(64) UNIQUE | e.g., `co2-node-01`, `teg-node-01` |
| `name` | VARCHAR(255) | |
| `module` | ENUM | `co2_monitoring`, `waste_heat_to_electricity` |
| `firmware_version` | VARCHAR(32) | |
| `token_hash` | TEXT | Hashed per-device ingestion secret |
| `status` | ENUM | `online`, `stale`, `offline`, `unknown` |
| `last_seen_at` | TIMESTAMPTZ | |

### `sensor_readings`
| Column | Type | Notes |
|---|---|---|
| `id` | BIGSERIAL (PK) | |
| `device_id` | UUID (FK) | Indexed with `measured_at DESC` |
| `session_id` | UUID (FK, nullable) | Links to `iot_experiment_sessions` |
| `measured_at` | TIMESTAMPTZ | Device timestamp |
| `received_at` | TIMESTAMPTZ | Server receipt timestamp |
| `sequence` | INTEGER | Deduplication key with `device_id` |
| `raw_payload` | JSONB | Exact incoming JSON |
| `normalised_values` | JSONB | Standardized units (`°C`, `ppm`, `V`, `A`, `W`) |
| `quality_status` | ENUM | `valid`, `out_of_range`, `sensor_fault`, `stale` |

### `iot_experiment_sessions`
| Column | Type | Notes |
|---|---|---|
| `id` | UUID (PK) | |
| `device_id` | UUID (FK) | |
| `organization_id` | UUID (FK) | |
| `name` | VARCHAR(255) | e.g., "TEG Load Test #2" |
| `started_at` | TIMESTAMPTZ | |
| `ended_at` | TIMESTAMPTZ | Nullable while active |
| `summary` | JSONB | Min/max/avg $\Delta T$, power, total Wh |
| `notes` | TEXT | |

### `waste_stream_profiles`
| Column | Type | Notes |
|---|---|---|
| `id` | UUID (PK) | |
| `organization_id` | UUID (FK) | |
| `name` | VARCHAR(255) | |
| `waste_category` | ENUM | `gas`, `liquid`, `solid`, `thermal`, `mixed` |
| `source_process` | VARCHAR(255) | |
| `composition` | JSONB | Chemical/physical breakdown |
| `quantity` | NUMERIC | |
| `quantity_unit` | VARCHAR(32) | `kg/hr`, `tonnes/day`, `m3/hr` |
| `hazard_class` | VARCHAR(100) | |
| `created_by` | UUID (FK) | |
| `created_at` | TIMESTAMPTZ | |

### `conversion_pathways`
| Column | Type | Notes |
|---|---|---|
| `id` | VARCHAR(64) (PK) | e.g., `co2-to-alcohol content/concentration in solution`, `waste-heat-teg` |
| `name` | VARCHAR(255) | |
| `input_category` | VARCHAR(64) | |
| `output_products` | JSONB | |
| `pathway_type` | ENUM | `physical`, `simulated`, `proposed` |
| `maturity_level` | SMALLINT | `0` (Concept) to `4` (Validated) |
| `model_version` | VARCHAR(32) | |
| `input_schema` | JSONB | JSON Schema for UI & validation |

### `simulation_runs`
| Column | Type | Notes |
|---|---|---|
| `id` | UUID (PK) | |
| `organization_id` | UUID (FK) | |
| `pathway_id` | VARCHAR(64) (FK) | |
| `waste_stream_profile_id` | UUID (FK, nullable) | |
| `created_by` | UUID (FK) | |
| `status` | ENUM | `pending`, `completed`, `failed` |
| `model_version` | VARCHAR(32) | |
| `inputs` | JSONB | |
| `outputs` | JSONB | |
| `assumptions` | JSONB | |
| `warnings` | JSONB | |
| `created_at` | TIMESTAMPTZ | |

### `resource_matches`, `alerts`, `audit_events`
- `resource_matches`: `id`, `waste_stream_profile_id`, `producer_org_id`, `receiver_org_id`, `match_score`, `match_explanation` (JSONB), `verification_status`, `created_at`.
- `alerts`: `id`, `device_id`, `organization_id`, `severity` (`info`, `warning`, `critical`), `category`, `message`, `created_at`, `acknowledged_at`, `acknowledged_by`.
- `reports`: `id`, `organization_id`, `created_by`, `title`, `base_currency`, `report_currency`, `fx_rate`, `fx_timestamp`, `fx_source`, `payload` (JSONB), `created_at`.
- `audit_events`: `id`, `actor_id`, `organization_id`, `action`, `entity_type`, `entity_id`, `details` (JSONB), `created_at`.
