# Dayflow — Frontend

Premium React frontend for the Dayflow HRMS, built for the hackathon demo.
Covers auth, role-based dashboards (Admin/HR vs Employee), employees,
attendance, leave, payroll, profile, and the **Dayflow AI** assistant.

## Stack
- React 18 + Vite
- React Router
- Tailwind CSS (custom "Dawn" design system — see `tailwind.config.js`)
- Recharts (available if you want extra charts)
- lucide-react icons

## Run it

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`. Sign in with any email/password — pick
**Employee** or **Admin / HR** on the login screen to see both experiences
(payroll and the Employees directory are Admin-only, matching the spec's
role-based access rules).

## Connecting your real backend

Everything currently runs on realistic sample data so the whole app —
including the AI assistant — is demoable standalone. To wire in your real
backend, **only one file matters**: `src/api/client.js`.

1. Create a `.env` file:
   ```
   VITE_API_BASE_URL=https://your-backend.example.com/api
   ```
2. In `src/api/client.js`, set `const USE_MOCK = false`.
3. Each exported function (`login`, `getEmployees`, `getAttendance`,
   `getLeaveRequests`, `applyLeave`, `decideLeave`, `getPayroll`,
   `askDayflowAI`, etc.) already has the real `axios` call written and
   commented in below the mock branch — just make sure your route paths
   match (or edit them).
4. `login()` should return `{ token, user: { id, name, role, department, ... } }`.
   The JWT is stored and attached automatically to every request afterward.

No other file needs to change — every page calls these functions, never
`axios` directly.

## Dayflow AI

`src/ai/aiEngine.js` is a local rule-based engine that answers HR questions
("who is absent today", "show pending leave requests", "what is the total
payroll") by reading the sample dataset directly — this is what powers the
Level 1/2 features from the plan (AI HR Assistant, Attendance Analysis,
Leave Analysis, Employee Insights, HR Alerts, Payroll Q&A with role gating).

To swap in a real LLM later: point `askDayflowAI()` in `src/api/client.js`
at your backend's `/ai/ask` endpoint (already stubbed) — the response shape
(`{ kind: 'text' | 'stat' | 'table' | 'alert', answer, ... }`) is what the
chat UI renders, so keep your backend's response in that shape and the
frontend needs zero changes.

## Design system

Tokens live in `tailwind.config.js`: a cool ink/off-white base with an
indigo→amber "dawn" gradient representing the arc of a workday. The
dashboard's signature element is the **Day Arc** (`src/components/DayArc.jsx`)
— a literal visualization of how today's workforce broke down, instead of
generic stat cards alone.

## Project structure

```
src/
  api/client.js        ← swap point for real backend
  ai/aiEngine.js        ← local AI reasoning engine
  context/AuthContext.jsx
  data/mockData.js      ← sample employees/attendance/leave/payroll
  components/           ← Sidebar, Topbar, StatCard, Badge, DayArc, ProtectedRoute
  pages/                ← Login, Signup, Dashboard, Employees, Attendance,
                           Leave, Payroll, AIAssistant, Profile
```
