# Dayflow — Payroll (Admin)

A frontend for the Dayflow HRMS admin payroll dashboard: employee payroll table,
editable salary structure, a payroll-cycle stepper (Draft → Review → Approved →
Disbursed), a "Run payroll" flow, and payroll trend / department charts.

## Run it

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Where to connect your backend

All employee data currently lives in `seedEmployees` at the top of
`src/App.jsx`. To wire it to a real API:

- Replace `seedEmployees` with a `useEffect` fetch from your `/api/employees`
  (or equivalent) endpoint on mount.
- `handleSave(updated)` — currently updates local state only. Point this at
  your `PUT /api/employees/:id/salary` endpoint.
- `handleRunPayroll` / `handleRunComplete` — currently simulate processing
  with timeouts. Point `handleRunComplete` at your `POST /api/payroll/run`
  endpoint, and drive the stepper (`cycleStage`) from the response.
- `trendData` — replace with your `/api/payroll/history` response.

## Stack

- React 18 + Vite
- Tailwind CSS
- lucide-react (icons)
- recharts (trend chart)
