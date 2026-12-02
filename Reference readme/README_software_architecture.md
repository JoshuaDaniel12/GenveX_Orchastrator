# AI-Powered Industrial Waste-to-Value Platform

## Software Architecture & Application README

> A multi-industry platform for industrial waste monitoring, IoT-based
> conversion demonstrations, AI-assisted resource matching, and Digital
> Twin simulation.

------------------------------------------------------------------------

## 1. Project Overview

The platform connects industries that generate waste with industries
that can reuse those materials. It combines:

-   Role-based user management
-   Industrial waste registration and classification
-   IoT device and sensor monitoring
-   Physical conversion prototype monitoring
-   AI-assisted conversion recommendations
-   Digital Twin simulations for additional conversion pathways
-   Industry-to-industry resource matching
-   Analytics, alerts, reports, and audit logs

### Physical prototype scope

The current physical demonstration contains two modules:

1.  **CO₂ monitoring → Methanol process feasibility / Digital Twin
    simulation**
    -   Monitor CO₂ concentration and relevant environmental/process
        parameters.
    -   Display an AI-assisted feasibility assessment and simulated
        process pathway.
    -   Do not represent simulated methanol production as actual
        methanol synthesis.
2.  **Industrial waste heat → Electricity**
    -   Use a thermoelectric generator (TEG) to demonstrate
        heat-to-electricity conversion.
    -   Monitor hot-side and cold-side temperatures, voltage, current,
        and calculated power.

Other waste-to-product pathways may be shown through AI recommendations
and Digital Twin simulations. They must be clearly labelled as simulated
or proposed unless physically validated.

------------------------------------------------------------------------

## 2. User Roles and Permissions

Use Role-Based Access Control (RBAC). Every user must belong to an
organization, except the platform Super Admin.

  -----------------------------------------------------------------------
  Role                                Main permissions
  ----------------------------------- -----------------------------------
  Super Admin                         Manage all organizations, users,
                                      devices, conversion pathways,
                                      platform settings, audit logs, and
                                      global analytics

  Industry Admin                      Manage their own organization,
                                      invite operators/viewers, register
                                      waste streams, assign devices,
                                      review recommendations, and view
                                      organization reports

  Operator                            View assigned devices, monitor live
                                      readings, acknowledge alerts,
                                      record batches, and update
                                      permitted process statuses

  Viewer / Jury                       Read-only access to approved
                                      dashboards, demonstrations, charts,
                                      and reports
  -----------------------------------------------------------------------

### Access rules

-   Users can only access data belonging to their organization unless
    explicitly granted platform-level access.
-   Operators can only control devices or processes assigned to them.
-   Viewers cannot edit records, device settings, or process parameters.
-   Only Super Admins can create or disable platform-wide conversion
    pathways.
-   All important administrative and operational actions should be
    recorded in an audit log.

------------------------------------------------------------------------

## 3. Application Pages and Navigation

### A. Public pages

  -----------------------------------------------------------------------
  Page                                Purpose
  ----------------------------------- -----------------------------------
  Landing Page                        Explain the platform, SDG impact,
                                      and main features

  About Project                       Explain the problem, solution,
                                      prototype scope, and technology

  Conversion Pathways                 Show physical and simulated
                                      conversion pathways

  Industry Network                    Explain how industries exchange
                                      reusable resources

  Login                               Authenticate registered users

  Register Organization               Submit a new industry registration
                                      request

  Contact / Help                      Provide support and project
                                      information
  -----------------------------------------------------------------------

Public users should not see private industrial data or device controls.

### B. Authentication and onboarding

Recommended pages:

1.  Login
2.  Forgot Password
3.  Reset Password
4.  Email Verification
5.  Organization Registration
6.  Pending Approval
7.  User Profile
8.  Change Password

Suggested onboarding flow:

``` text
Landing Page
    |
    v
Register Organization
    |
    v
Submit Organization Details
    |
    v
Super Admin Review
    |
    +---- Rejected / More Information Required
    |
    v
Approved Organization
    |
    v
Industry Admin Account Activated
    |
    v
Invite Operators and Viewers
    |
    v
Industry Dashboard
```

For a hackathon MVP, Super Admin can create the first Industry Admin
account manually.

### C. Super Admin Panel

The Super Admin has platform-wide access.

Recommended sidebar:

-   Overview
-   Organizations
-   User Management
-   Waste Streams
-   Conversion Pathways
-   IoT Devices
-   Device Health
-   AI Recommendations
-   Digital Twin Models
-   Industry Matching
-   Alerts & Incidents
-   Analytics & Reports
-   Audit Logs
-   Platform Settings

#### Super Admin dashboard widgets

-   Total registered industries
-   Active users
-   Total registered waste streams
-   Connected IoT devices
-   Devices offline
-   Active conversion demonstrations
-   AI recommendations generated
-   Resource matches proposed
-   Recent platform activity

#### Super Admin functions

**Organizations** - Approve or reject registration requests. - View
organization profiles. - Suspend or reactivate an organization. - View
organization activity.

**Users** - Create, edit, deactivate, and assign roles. - Send
invitations. - Reset access through secure authentication workflows.

**Devices** - Register devices and associate them with an
organization. - Assign a device to a prototype or process. - View
last-seen time and connection status. - Review sensor health and
telemetry history.

**Conversion pathways** - Create and edit pathway definitions. - Mark a
pathway as Physical, Simulated, or Proposed. - Define input waste,
expected outputs, required resources, and applicable constraints.

### D. Industry Admin Panel

Each industry has a private workspace.

Recommended sidebar:

-   Overview
-   My Organization
-   Waste Management
-   Waste Classification
-   Conversion Opportunities
-   My Devices
-   Live Monitoring
-   Conversion Batches
-   AI Recommendations
-   Industry Matching
-   Digital Twin
-   Reports
-   Team Management
-   Notifications
-   Settings

#### Industry dashboard

Show:

-   Registered waste streams
-   Waste quantity and units
-   Active devices
-   Current prototype status
-   Latest sensor readings
-   Conversion opportunities
-   Potential resource matches
-   Recent alerts
-   Monthly waste and recovery trends

#### Waste Management

Industry Admin can register a waste stream with:

-   Waste name
-   Waste category
-   Source process
-   Quantity
-   Unit (kg, tonnes, litres, m³, etc.)
-   Composition, if known
-   Physical state
-   Temperature, where relevant
-   Hazard classification and safety documentation
-   Location
-   Availability frequency
-   Uploaded laboratory reports or supporting documents

Do not assume that a waste stream is safe or suitable for a conversion
solely from its name. Store composition, test evidence, and safety
constraints.

### E. Operator Panel

Keep the Operator interface simple and task-focused.

Recommended pages:

-   My Assigned Devices
-   Live Sensor Monitoring
-   Process Status
-   Active Conversion Batch
-   Alerts
-   Maintenance Checklist
-   Activity History

Operator actions:

-   View assigned sensor data.
-   Start or stop an approved demonstration where the hardware design
    supports it.
-   Record a batch or demonstration session.
-   Acknowledge an alert.
-   Add operational notes.
-   Report a sensor fault.

Any physical control command must have server-side authorization, safety
interlocks, and a logged record. The web interface must not bypass
hardware safety controls.

### F. Viewer / Jury Mode

Provide a separate read-only presentation mode.

Recommended pages:

-   Project Overview
-   Live Prototype Monitoring
-   CO₂ Monitoring & Digital Twin
-   Waste Heat-to-Electricity
-   AI Conversion Recommendations
-   Industry Resource Matching
-   Environmental Impact Estimates
-   Demonstration History

Features:

-   Large live metric cards
-   Clear charts
-   Process flow diagrams
-   Physical vs simulated status labels
-   Full-screen presentation layout
-   No access to private organization information
-   No device-control buttons

------------------------------------------------------------------------

## 4. Main Application Modules

### Module 1: Organization Management

Purpose: Manage industries and their teams.

Core features: - Organization registration and approval - Organization
profile - Industry type and location - Team invitations - Role
assignments - Organization status

### Module 2: Waste Management

Purpose: Create a structured record of waste generated by industries.

Core features: - Waste stream registration - Composition and quantity
records - Waste category classification - Document uploads -
Availability status - Waste history

### Module 3: IoT Device Management

Purpose: Connect ESP32-based prototypes to the platform.

Core features: - Device registration - Device-to-organization mapping -
Device-to-prototype mapping - Sensor configuration - Device
online/offline status - Last-seen timestamp - Telemetry history - Sensor
fault and threshold alerts

### Module 4: Live Monitoring

Purpose: Display real-time and historical readings.

#### Prototype A: CO₂ monitoring

Suggested telemetry:

  Field               Unit             Source
  ------------------- ---------------- --------------------
  CO₂ concentration   ppm              NDIR CO₂ sensor
  Temperature         °C               Temperature sensor
  Device status       Online/Offline   Device heartbeat
  Timestamp           Date/time        Device/server

The dashboard can use these readings as inputs to an AI feasibility
assessment and Digital Twin simulation. Do not label this as actual
methanol production.

#### Prototype B: Waste heat to electricity

Suggested telemetry:

  Field                    Unit             Source
  ------------------------ ---------------- ------------------------------------
  Hot-side temperature     °C               K-type thermocouple + MAX6675
  Cold-side temperature    °C               K-type thermocouple + MAX6675
  Temperature difference   °C               Calculated
  Voltage                  V                INA219, within its supported range
  Current                  mA or A          INA219, within its supported range
  Power                    W                Calculated from voltage × current
  Energy                   Wh               Integrated power over time
  Device status            Online/Offline   Device heartbeat

Formulas:

``` text
Temperature Difference = Hot-side Temperature - Cold-side Temperature

Electrical Power (W) = Voltage (V) × Current (A)

Energy (Wh) = Sum of Power (W) × elapsed time (hours)
```

For accurate power measurement, voltage and current must be measured at
the same electrical point and under a defined load. Account for
converter losses if showing conditioned output.

### Module 5: AI Waste Classification and Recommendations

Purpose: Help industries understand potential uses for their waste.

Possible inputs: - Waste category - Composition - Quantity - Physical
state - Temperature - pH or other relevant measured properties -
Location - Safety and regulatory constraints

Possible outputs: - Candidate conversion pathways - Required additional
tests - Potential products - Resource requirements - Estimated energy
demand - Estimated process complexity - Confidence or evidence level -
Safety warnings

AI recommendations must be presented as decision support, not guaranteed
chemical outcomes. Require human review for high-impact or
safety-sensitive recommendations.

### Module 6: Digital Twin Simulation

Purpose: Demonstrate additional conversion possibilities digitally.

Each simulation should include: - Input material and assumed
composition - Selected conversion pathway - Process parameters - Model
assumptions - Estimated output - Estimated energy requirements -
Simulation status - Model version - Date and time

Clearly distinguish: - **Physical:** Demonstrated by real hardware. -
**Simulated:** Calculated by a software model. - **Proposed:** Suggested
but not yet tested.

### Module 7: Industry-to-Industry Matching

Purpose: Connect waste generators with potential resource consumers.

Example workflow:

``` text
Industry A registers a waste stream
             |
             v
Platform identifies material properties
             |
             v
AI searches for compatible resource needs
             |
             v
Potential Industry B is identified
             |
             v
Admin reviews compatibility and constraints
             |
             v
Match is proposed to both industries
             |
             v
Both parties accept / reject / request details
```

Matching factors: - Material composition - Quantity and consistency -
Required quality - Geographic distance - Transportation constraints -
Safety and regulatory requirements - Consumer demand

Do not automatically disclose one industry's private data to another.
Use controlled sharing and explicit approval.

### Module 8: Reports and Analytics

Reports can include: - Waste generated by category - Waste utilization
opportunities - Sensor readings over time - Conversion demonstration
records - Electricity generated by the TEG prototype - Estimated
resource recovery - AI recommendations - Industry matches - Device
uptime

Environmental impact calculations must show the calculation method,
assumptions, and whether the result is measured or estimated.

------------------------------------------------------------------------

## 5. Recommended Frontend Architecture

Suggested stack:

-   React or Next.js
-   TypeScript
-   Tailwind CSS
-   Reusable component library
-   Chart library for sensor graphs
-   Responsive layouts for desktop, tablet, and mobile

Suggested folder structure:

``` text
frontend/
├── public/
│   ├── images/
│   └── icons/
│
├── src/
│   ├── app/
│   │   ├── (public)/
│   │   │   ├── page.tsx
│   │   │   ├── about/
│   │   │   └── pathways/
│   │   │
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   └── forgot-password/
│   │   │
│   │   ├── admin/
│   │   ├── industry/
│   │   ├── operator/
│   │   └── viewer/
│   │
│   ├── components/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── dashboard/
│   │   ├── charts/
│   │   ├── forms/
│   │   ├── tables/
│   │   └── status/
│   │
│   ├── features/
│   │   ├── authentication/
│   │   ├── organizations/
│   │   ├── users/
│   │   ├── waste/
│   │   ├── devices/
│   │   ├── telemetry/
│   │   ├── conversions/
│   │   ├── ai/
│   │   ├── digital-twin/
│   │   ├── matching/
│   │   ├── reports/
│   │   └── notifications/
│   │
│   ├── services/
│   │   ├── api.ts
│   │   ├── auth.ts
│   │   ├── telemetry.ts
│   │   └── realtime.ts
│   │
│   ├── hooks/
│   ├── types/
│   ├── utils/
│   └── styles/
│
└── README.md
```

------------------------------------------------------------------------

## 6. Recommended Backend Architecture

For a hackathon MVP, use a modular monolith rather than introducing
unnecessary microservices.

Suggested backend responsibilities:

-   Authentication and authorization
-   Organization and user management
-   Waste stream APIs
-   Device registration
-   IoT telemetry ingestion
-   Conversion records
-   AI recommendation orchestration
-   Digital Twin simulation APIs
-   Industry matching
-   Reports and notifications

Suggested stack:

-   Node.js with Express or NestJS
-   TypeScript
-   PostgreSQL for structured application data
-   Firebase Authentication, if using Firebase for login
-   Firebase Realtime Database or Firestore for live prototype telemetry
-   Firebase Cloud Messaging or another notification service
-   Python service only if a separate AI/model service is genuinely
    needed

### Backend folder structure

``` text
backend/
├── src/
│   ├── config/
│   ├── middleware/
│   │   ├── authenticate.ts
│   │   ├── authorize-role.ts
│   │   └── validate-request.ts
│   │
│   ├── modules/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── organizations/
│   │   ├── waste/
│   │   ├── devices/
│   │   ├── telemetry/
│   │   ├── conversions/
│   │   ├── ai-recommendations/
│   │   ├── digital-twin/
│   │   ├── matching/
│   │   ├── reports/
│   │   └── notifications/
│   │
│   ├── integrations/
│   │   ├── firebase/
│   │   ├── ai/
│   │   └── iot/
│   │
│   ├── database/
│   ├── jobs/
│   ├── utils/
│   └── server.ts/
│
├── tests/
├── .env.example
└── README.md
```

------------------------------------------------------------------------

## 7. IoT Data Architecture

### Recommended data flow

``` text
Physical Sensors
      |
      v
ESP32 Firmware
      |
      v
Wi-Fi
      |
      v
Secure Telemetry API / MQTT Broker
      |
      v
Backend Validation
      |
      +--------------------+
      |                    |
      v                    v
Live Data Store       Historical Database
      |                    |
      v                    v
Realtime Dashboard    Charts & Reports
      |
      v
Alerts / AI / Analytics
```

For a small hackathon build, ESP32 can send JSON data over HTTPS to a
backend endpoint or use MQTT with authentication. Avoid exposing
database admin credentials or unrestricted write access inside ESP32
firmware.

### Example telemetry JSON

Waste heat prototype:

``` json
{
  "deviceId": "TEG-DEVICE-001",
  "prototype": "waste-heat-electricity",
  "timestamp": "2026-11-30T10:30:00Z",
  "readings": {
    "hotSideTempC": 100.0,
    "coldSideTempC": 30.0,
    "deltaTempC": 70.0,
    "voltageV": 1.2,
    "currentA": 0.12,
    "powerW": 0.144
  },
  "status": "online"
}
```

These are example values for the data format, not actual device
readings.

CO₂ monitoring prototype:

``` json
{
  "deviceId": "CO2-DEVICE-001",
  "prototype": "co2-monitoring",
  "timestamp": "2026-11-30T10:30:00Z",
  "readings": {
    "co2Ppm": 850,
    "temperatureC": 28.5
  },
  "status": "online"
}
```

------------------------------------------------------------------------

## 8. Database Architecture

Recommended core entities:

  Table / Collection     Purpose
  ---------------------- ---------------------------------------------
  users                  User profile and account reference
  organizations          Registered industries
  organization_members   User-to-organization roles
  invitations            Pending team invitations
  waste_streams          Registered industrial waste
  waste_composition      Composition and test results
  devices                ESP32 and device registry
  sensors                Sensor definitions and calibration metadata
  telemetry              Timestamped sensor readings
  conversion_pathways    Physical, simulated, and proposed pathways
  conversion_batches     Demonstration or conversion sessions
  ai_recommendations     AI-generated suggestions and evidence
  simulations            Digital Twin runs and outputs
  industry_matches       Proposed resource matches
  alerts                 Device and process alerts
  reports                Generated report references
  audit_logs             Important user and system actions

### Important relationships

``` text
Organization
  ├── Users
  ├── Waste Streams
  ├── Devices
  │     └── Sensors
  │           └── Telemetry
  ├── Conversion Batches
  ├── AI Recommendations
  └── Industry Matches
```

Every organization-owned record should include an `organization_id`.
Enforce organization-level access in backend queries and, where
applicable, database row-level security.

------------------------------------------------------------------------

## 9. Suggested API Structure

Use versioned REST APIs.

  Method   Endpoint                                 Purpose
  -------- ---------------------------------------- ------------------------------
  POST     /api/v1/auth/login                       Login
  POST     /api/v1/organizations                    Register organization
  GET      /api/v1/admin/organizations              List organizations
  PATCH    /api/v1/admin/organizations/:id/status   Approve / suspend
  GET      /api/v1/users/me                         Current user
  GET      /api/v1/waste-streams                    List permitted waste streams
  POST     /api/v1/waste-streams                    Register waste
  GET      /api/v1/devices                          List permitted devices
  POST     /api/v1/devices                          Register device
  POST     /api/v1/telemetry                        Receive sensor data
  GET      /api/v1/telemetry/:deviceId              Retrieve readings
  POST     /api/v1/conversions/batches              Create demonstration record
  POST     /api/v1/ai/recommendations               Generate recommendation
  POST     /api/v1/simulations                      Run Digital Twin
  GET      /api/v1/matches                          View permitted matches
  POST     /api/v1/matches                          Propose a match
  GET      /api/v1/reports                          List permitted reports

All endpoints must validate authentication, role, organization
ownership, input schema, and rate limits as appropriate.

------------------------------------------------------------------------

## 10. Security and Reliability

Minimum requirements:

-   Secure password handling through a trusted authentication provider.
-   Role-based and organization-based authorization on the backend.
-   HTTPS for all production API communication.
-   Never expose service-account keys or database admin credentials in
    frontend code.
-   Use environment variables for secrets.
-   Validate all incoming telemetry.
-   Check device identity and authentication.
-   Rate-limit public and device ingestion endpoints.
-   Maintain audit logs for administrative actions.
-   Back up important application data.
-   Add sensor timestamp, device status, and data-quality indicators.
-   Clearly mark missing, stale, simulated, and invalid readings.
-   Keep physical emergency stops and hardware safety interlocks
    independent of the web application.

------------------------------------------------------------------------

## 11. Recommended UI Layout

### Main dashboard layout

``` text
+----------------------------------------------------------+
| LOGO       Search                 Notifications  Profile |
+----------------------+-----------------------------------+
| Sidebar              | Dashboard                         |
|                      |                                   |
| Overview             |  Total Industries   Active Devices |
| Organizations        |       12                 05        |
| Waste Management     |                                   |
| IoT Monitoring       |  Live Sensor Monitoring           |
| Conversions          |  [Temperature Chart]              |
| AI Recommendations   |  [Voltage / Power Chart]           |
| Digital Twin         |                                   |
| Industry Matching    |  Recent Alerts                    |
| Reports              |  Recent Activity                  |
| Settings             |                                   |
+----------------------+-----------------------------------+
```

### Visual design recommendation

-   Use a professional industrial-tech theme.
-   Use navy or dark slate for navigation.
-   Use teal/green for successful conversion or healthy devices.
-   Use orange for heat-related data.
-   Use red only for critical alerts.
-   Keep charts and metric cards consistent.
-   Use responsive layouts.
-   Provide a dedicated full-screen Jury Mode.

------------------------------------------------------------------------

## 12. Development Roadmap

Build the project in phases. Do not implement every feature at once.

### Phase 1 --- Foundation

-   [ ] Create frontend and backend projects.
-   [ ] Set up database and authentication.
-   [ ] Build login and logout.
-   [ ] Implement role-based routing.
-   [ ] Build the public landing page.
-   [ ] Create the Super Admin dashboard.
-   [ ] Create organization registration and approval.

### Phase 2 --- Industry Management

-   [ ] Build Industry Admin dashboard.
-   [ ] Build user invitations and role management.
-   [ ] Build waste stream registration.
-   [ ] Build waste stream listing and details.
-   [ ] Add organization-level data access restrictions.

### Phase 3 --- IoT Monitoring

-   [ ] Register ESP32 devices.
-   [ ] Connect CO₂ monitoring hardware.
-   [ ] Connect TEG monitoring hardware.
-   [ ] Create telemetry ingestion API.
-   [ ] Store timestamped readings.
-   [ ] Build live monitoring dashboards.
-   [ ] Add device online/offline indicators.
-   [ ] Add charts and alert thresholds.

### Phase 4 --- Conversion Intelligence

-   [ ] Add conversion pathway catalogue.
-   [ ] Build AI recommendation interface.
-   [ ] Add Digital Twin simulation interface.
-   [ ] Label physical, simulated, and proposed pathways.
-   [ ] Store simulation assumptions and results.

### Phase 5 --- Industry Network

-   [ ] Build industry resource matching.
-   [ ] Add match proposal workflow.
-   [ ] Add acceptance/rejection workflow.
-   [ ] Add controlled data sharing.
-   [ ] Build reports and analytics.

### Phase 6 --- Hackathon Presentation

-   [ ] Build Jury Mode.
-   [ ] Add full-screen prototype dashboards.
-   [ ] Add process flow visualizations.
-   [ ] Add sample/demo data clearly labelled as demo data.
-   [ ] Test all role permissions.
-   [ ] Test device disconnection and recovery.
-   [ ] Prepare a reliable offline fallback demonstration.

------------------------------------------------------------------------

## 13. Recommended MVP Scope

For a hackathon, I recommend completing these features first.

  Feature                           Priority
  --------------------------------- --------------------
  Login and role-based access       Must have
  Super Admin dashboard             Must have
  Industry Admin dashboard          Must have
  Operator and Viewer roles         Must have
  CO₂ live monitoring               Must have
  TEG live monitoring               Must have
  Firebase / backend telemetry      Must have
  AI conversion recommendations     Must have
  Digital Twin interface            Must have
  Industry matching                 Good to have
  Advanced reports                  Good to have
  Complex approval workflows        Later
  Multi-tenant enterprise billing   Not needed for MVP

### Suggested first demonstration flow

1.  Super Admin logs in and approves an industry.
2.  Industry Admin logs in and registers a waste stream.
3.  Operator opens the TEG monitoring page.
4.  ESP32 sends live temperature, voltage, current, and power readings.
5.  Dashboard displays live values and charts.
6.  Viewer opens Jury Mode and sees the physical and simulated
    conversion pathways.
7.  AI recommendation page demonstrates additional possible
    waste-to-value opportunities.

------------------------------------------------------------------------

## 14. Final Recommended Architecture

``` text
                    USERS
                      |
          +-----------+-----------+
          |           |           |
       Super       Industry    Operator /
       Admin        Admin       Viewer
          |           |           |
          +-----------+-----------+
                      |
                FRONTEND APP
              React / Next.js
                      |
                BACKEND API
              Node.js / NestJS
                      |
       +--------------+----------------+
       |              |                |
    Auth & RBAC   Core Platform    AI / Simulation
       |           Modules             |
       |              |                |
       +--------------+----------------+
                      |
                  DATABASE
             PostgreSQL / Firebase
                      |
            IoT Telemetry Pipeline
                      |
              ESP32 DEVICES
                /       \
               /         \
       CO₂ Monitoring    TEG Monitoring
              |                |
         CO₂ Sensor       Thermocouples
                               |
                            MAX6675
                               |
                            INA219
                               |
                      Temperature & Power
                         Measurements
```

### Final recommendation

Build the application as a **multi-tenant industrial resource platform
with role-based access**, not as separate dashboards for each prototype.

Keep the two physical demonstrations connected to one central IoT
monitoring system. Make AI recommendations, Digital Twin simulations,
and industry matching reusable platform modules.

This architecture gives the project room to expand from two hackathon
prototypes into a broader industrial circular-economy platform without
having to redesign the whole application.

------------------------------------------------------------------------

## 15. Project Success Criteria

The first complete version should be able to:

-   Authenticate users and enforce their roles.
-   Separate data between industries.
-   Register waste streams and conversion pathways.
-   Receive and display real ESP32 telemetry.
-   Display live and historical sensor data.
-   Distinguish measured results from simulations.
-   Generate AI-assisted conversion suggestions.
-   Demonstrate a Digital Twin workflow.
-   Propose resource matches between industries.
-   Provide a read-only jury presentation mode.

**End of README**
