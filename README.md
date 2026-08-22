
# HR & Payroll Gateway — Backend

Node.js + Express + MongoDB backend covering employee management, salary
structures, monthly payroll runs, Indian statutory deductions (PF, ESI,
Professional Tax), income-tax (TDS) computation, and PDF payslip generation.

## Stack

- **Runtime:** Node.js 18+, Express 4
- **Database:** MongoDB via Mongoose
- **Auth:** JWT (Bearer tokens), bcrypt password hashing, role-based access (`admin`, `hr`, `employee`)
- **PDF:** pdfkit (streamed, no temp files)
- **Hardening:** helmet, cors (allow-list), express-mongo-sanitize, rate limiting, centralized error handling

## Setup

```bash
cp .env.example .env      # fill in MONGO_URI, JWT secrets, CORS_ORIGIN, company info
npm install
npm run seed               # creates the first admin user (see ADMIN_EMAIL/ADMIN_PASSWORD in .env or defaults)
npm run dev                 # nodemon, or `npm start` for production
```

The seed script prints the admin email/password used — log in and change the
password immediately via `PATCH /api/auth/update-password`.

## Data model

- **User** — login credentials + role. One User is linked 1:1 to an Employee (except pure admin accounts).
- **Employee** — profile, department, statutory IDs (PAN/UAN/ESI), bank details.
- **SalaryStructure** — effective-dated CTC breakdown per employee. A new structure is created (not overwritten) whenever pay changes, so past payroll always references the structure that was active at the time.
- **TaxDeclaration** — per financial-year regime choice (old/new) and declared 80C/80D/etc. investments, used to project annual tax.
- **Payroll** — one record per employee per month: prorated earnings, PF/ESI/PT/TDS deductions, net pay, and status (`draft → approved → paid`).

## API overview

All routes are prefixed `/api`. Protected routes require `Authorization: Bearer <token>`.

| Method | Route | Access | Purpose |
|---|---|---|---|
| POST | `/auth/register` | admin | Create a login (admin/hr/employee) |
| POST | `/auth/login` | public | Get a JWT |
| GET | `/auth/me` | any | Current user + linked employee |
| PATCH | `/auth/update-password` | any | Change own password |
| POST | `/employees` | admin, hr | Create employee (+ linked user) |
| GET | `/employees` | admin, hr | List employees (paginated, filterable) |
| GET | `/employees/:id` | self, admin, hr | Get one employee |
| PATCH | `/employees/:id` | admin, hr | Update employee fields |
| DELETE | `/employees/:id` | admin | Soft-delete (deactivate) |
| POST | `/employees/:id/salary-structure` | admin, hr | Assign new effective-dated CTC structure |
| GET | `/employees/:id/salary-structure` | self, admin, hr | Salary structure history |
| PUT | `/employees/:id/tax-declaration/:fy` | self, admin, hr | Upsert declared investments / regime |
| GET | `/employees/:id/tax-declaration/:fy` | self, admin, hr | Get declaration |
| PATCH | `/tax-declarations/:id/verify` | admin, hr | HR sign-off on a declaration |
| POST | `/payroll/generate` | admin, hr | Generate/regenerate one employee's payroll for a month |
| POST | `/payroll/generate-bulk` | admin, hr | Generate payroll for all active employees |
| GET | `/payroll` | admin, hr | List payroll records (filter by month/year/employee/status) |
| GET | `/payroll/me` | any | Own payroll history |
| PATCH | `/payroll/:id/approve` | admin, hr | draft → approved |
| PATCH | `/payroll/:id/mark-paid` | admin, hr | approved → paid |
| GET | `/payslips/:payrollId` | self, admin, hr | Download payslip PDF (requires approved/paid payroll) |
| GET | `/health` | public | Liveness check |

## Payroll generation flow

1. HR sets up an employee's `SalaryStructure` (basic/HRA/allowances + PF/ESI/PT rules).
2. Employee (or HR on their behalf) submits a `TaxDeclaration` for the financial year — regime + investments.
3. HR calls `POST /payroll/generate-bulk` for a month: for each active employee, the backend
   picks the structure effective as of that month, prorates for LOP days, computes PF/ESI/PT,
   projects annual tax from the chosen regime and declared investments, and derives the monthly TDS.
4. HR reviews draft payroll, then `approve`s and later `mark-paid`s each record (or drives this from a payroll UI).
5. Once approved, employees (or HR) can download the payslip PDF.

## Important notes before production use

- **Tax slabs, PF/ESI ceilings, and Professional Tax tables** in `utils/taxCalculator.js` are
  set to reasonable current defaults but change with each Union Budget / state notification —
  verify against the latest CBDT/EPFO/ESIC rules before relying on this for real payroll.
  Only three states' PT slabs are stubbed in; add the rest as needed.
  For a compliance-critical or large-scale deployment, plan to consult a payroll/tax professional
  and add a proper year-over-year slab versioning table rather than hardcoded constants.
- Set strong, unique `JWT_SECRET`/`JWT_REFRESH_SECRET` values in production and restrict `CORS_ORIGIN`
  to your actual frontend domain(s).
- Sensitive fields (`aadhaarNumber`, `accountNumber`) use Mongoose `select: false` so they're excluded
  by default — explicitly `.select('+accountNumber')` only where genuinely needed, and consider
  field-level encryption at rest for a real deployment.
- MongoDB indexes are defined on the schemas; run this against a replica-set or Atlas cluster in production
  for durability.



