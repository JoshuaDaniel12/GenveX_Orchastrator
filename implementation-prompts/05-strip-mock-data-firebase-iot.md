# Change Point 5 — Strip Mock Data, Use Firebase/IoT Data

## Prompt

Remove all mock/demo data from the application and replace it with live data coming from IoT into Firebase Realtime Database, then into the application.

### Remove These Mock Data Generators
- `generateDemoKPIs`, `generateDemoTrendData`, `generateDemoRevenueData`, `generateDemoConversionData`, `generateDemoIoTData`

### Replace With Firebase Data
Replace all hardcoded/simulated KPIs, charts, tables, and values with real data from Firebase Realtime Database paths:
- `/iot` (co2_ppm, approval, pump, emergencyStop, status)
- `/industrialData/{companyId}/wasteStreams`
- `/conversions/{companyId}`
- `/revenue/{companyId}`

Remove or repurpose the `demoMode` toggle. All pages must source data from Firebase/IoT, not from `src/lib/demo/demoData.ts`.

## Files to Read

- `co2/src/lib/demo/demoData.ts` — all mock data generators (129 lines)
- `co2/src/app/dashboard/page.tsx` — uses mock data (lines 13, 158-160, 278-321)
- `co2/src/app/dashboard/revenue/page.tsx` — uses mock data (lines 8, 14-15)
- `co2/src/app/dashboard/monitoring/page.tsx` — uses mock data (lines 10, 26)
- `co2/src/stores/appStore.ts` — `demoMode` state (lines 1-47)
- `co2/src/lib/firebase/database.ts` — existing Firebase read functions (subscribeToIoT, subscribeToWasteStreams, subscribeToConversions, subscribeToRevenue, etc.) (lines 1-251)
- `co2/src/stores/iotStore.ts` — IoT state + Firebase subscription (lines 1-115)
- `co2/src/types/iot.ts` — IoT types (lines 1-40)

## Files to Create / Modify

- `co2/src/lib/demo/demoData.ts` — strip or deprecate all mock generators
- `co2/src/app/dashboard/page.tsx` — replace mock KPIs/charts with Firebase data
- `co2/src/app/dashboard/revenue/page.tsx` — replace mock revenue with Firebase data
- `co2/src/app/dashboard/monitoring/page.tsx` — replace mock trend with Firebase data
- `co2/src/stores/appStore.ts` — remove/repurpose `demoMode`
- Other dashboard pages that use mock data (conversions, products, waste-streams, environmental, etc.)

## Constraints

- Preserve Firebase integrations
- All data must come from Firebase/IoT, not hardcoded mocks
- Remove or repurpose `demoMode`
