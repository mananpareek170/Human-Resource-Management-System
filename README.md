Action: view_file({"path":"/app/design_guidelines.json"})
Observation: [Showing lines 1-235 of 235 total] /app/design_guidelines.json:
1|{
2|  "theme_strategy": {
3|    "theme_mode": "Clean corporate light theme with high clarity, crisp typography, and subtle slate/navy grounding (light default with subtle ambient contrast)",
4|    "aesthetic_direction": "Precision Human Capital Operating System — crisp geometric cards, slate borders, deep midnight indigo accents (#0F172A), vibrant cyan-blue highlights (#2563EB and #0284C7), warm emerald status indicators (#059669), and immaculate spacing",
5|    "emotional_tone": "Authoritative, dependable, crystal clear, empowering, frictionless"
6|  },
7|  "typography": {
8|    "font_family_headings": "Plus Jakarta Sans, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
9|    "font_family_body": "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
10|    "font_family_mono": "'JetBrains Mono', monospace",
11|    "scale": {
12|      "h1": "text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight",
13|      "h2": "text-2xl sm:text-3xl font-bold tracking-tight text-slate-900",
14|      "h3": "text-xl sm:text-2xl font-semibold tracking-tight text-slate-800",
15|      "h4": "text-base sm:text-lg font-semibold text-slate-800",
16|      "subtitle": "text-sm sm:text-base text-slate-500 font-normal leading-relaxed",
17|      "body": "text-sm text-slate-600 leading-relaxed",
18|      "caption": "text-xs font-medium text-slate-400 tracking-wider uppercase",
19|      "code_stat": "font-mono font-bold text-slate-900"
20|    }
21|  },
22|  "colors": {
23|    "brand_primary": "#0F172A",
24|    "brand_secondary": "#1E293B",
25|    "accent_blue": "#2563EB",
26|    "accent_blue_light": "#EFF6FF",
27|    "accent_teal": "#0D9488",
28|    "accent_teal_light": "#F0FDFA",
29|    "status_present": {
30|      "bg": "#ECFDF5",
31|      "text": "#065F46",
32|      "border": "#A7F3D0",
33|      "dot": "#10B981"
34|    },
35|    "status_absent": {
36|      "bg": "#FEF2F2",
37|      "text": "#991B1B",
38|      "border": "#FECACA",
39|      "dot": "#EF4444"
40|    },
41|    "status_half_day": {
42|      "bg": "#FFFBEB",
43|      "text": "#92400E",
44|      "border": "#FDE68A",
45|      "dot": "#F59E0B"
46|    },
47|    "status_leave": {
48|      "bg": "#F5F3FF",
49|      "text": "#5B21B6",
50|      "border": "#DDD6FE",
51|      "dot": "#8B5CF6"
52|    },
53|    "status_pending": {
54|      "bg": "#EFF6FF",
55|      "text": "#1E40AF",
56|      "border": "#BFDBFE",
57|      "dot": "#3B82F6"
58|    },
59|    "status_approved": {
60|      "bg": "#ECFDF5",
61|      "text": "#065F46",
62|      "border": "#A7F3D0",
63|      "dot": "#10B981"
64|    },
65|    "status_rejected": {
66|      "bg": "#FEF2F2",
67|      "text": "#991B1B",
68|      "border": "#FECACA",
69|      "dot": "#EF4444"
70|    },
71|    "surfaces": {
72|      "app_bg": "#F8FAFC",
73|      "sidebar_bg": "#FFFFFF",
74|      "card_bg": "#FFFFFF",
75|      "card_subtle": "#F1F5F9",
76|      "border_default": "#E2E8F0",
77|      "border_highlight": "#CBD5E1"
78|    }
79|  },
80|  "grids_and_layouts": {
81|    "app_shell": "flex min-h-screen bg-slate-50/70 antialiased font-sans text-slate-800",
82|    "sidebar": "w-64 border-r border-slate-200/80 bg-white flex flex-col justify-between shrink-0 sticky top-0 h-screen z-40 transition-all duration-300",
83|    "content_area": "flex-1 flex flex-col min-w-0 overflow-y-auto min-h-screen",
84|    "top_navbar": "h-16 px-6 lg:px-8 bg-white/90 backdrop-blur-md border-b border-slate-200/80 flex items-center justify-between sticky top-0 z-30",
85|    "page_container": "p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-8",
86|    "kpi_grid": "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5",
87|    "dashboard_split": "grid grid-cols-1 lg:grid-cols-12 gap-6",
88|    "bento_main_col": "lg:col-span-8 space-y-6",
89|    "bento_side_col": "lg:col-span-4 space-y-6"
90|  },
91|  "visual_enhancers": {
92|    "card_style": "bg-white rounded-xl border border-slate-200/80 shadow-[0_1px_3px_0_rgba(0,0,0,0.04),0_1px_2px_-1px_rgba(0,0,0,0.04)] hover:border-slate-300 transition-all duration-200",
93|    "stat_card": "p-5 bg-white rounded-xl border border-slate-200/80 hover:shadow-md transition-shadow",
94|    "badge_pill": "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border",
95|    "button_primary": "bg-slate-900 hover:bg-slate-800 active:scale-[0.98] text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-all shadow-sm focus:ring-2 focus:ring-slate-900 focus:ring-offset-2",
96|    "button_secondary": "bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 px-4 py-2.5 rounded-lg text-sm font-medium transition-all shadow-2xs hover:border-slate-300",
97|    "button_accent": "bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-all shadow-sm focus:ring-2 focus:ring-blue-600 focus:ring-offset-2",
98|    "table_header": "bg-slate-50/80 text-xs font-semibold text-slate-500 uppercase tracking-wider py-3.5 px-4 text-left border-b border-slate-200",
99|    "table_row": "border-b border-slate-100 hover:bg-slate-50/60 transition-colors py-3.5 px-4 text-sm text-slate-700",
100|    "modal_overlay": "fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4",
101|    "modal_box": "bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 space-y-5"
102|  },
103|  "image_urls": {
104|    "employee_portraits": [
105|      {
106|        "role": "Alex Mercer (HR Admin / Operations Lead)",
107|        "url": "https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MDV8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBvcnRyYWl0cyUyMGVtcGxveWVlfGVufDB8fHx8MTc4NzM3MDgzM3ww&ixlib=rb-4.1.0&q=85",
108|        "description": "Executive portrait in suit for HR administrator"
109|      },
110|      {
111|        "role": "Sarah Jenkins (Lead Product Designer)",
112|        "url": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MDV8MHwxfHNlYXJjaHwyfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBvcnRyYWl0cyUyMGVtcGxveWVlfGVufDB8fHx8MTc4NzM3MDgzM3ww&ixlib=rb-4.1.0&q=85",
113|        "description": "Female senior employee portrait in professional blazer"
114|      },
115|      {
116|        "role": "Elena Rostova (Senior Software Engineer)",
117|        "url": "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MDV8MHwxfHNlYXJjaHwzfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBvcnRyYWl0cyUyMGVtcGxveWVlfGVufDB8fHx8MTc4NzM3MDgzM3ww&ixlib=rb-4.1.0&q=85",
118|        "description": "Smiling female engineer employee portrait"
119|      },
120|      {
121|        "role": "David Chen (Marketing Director)",
122|        "url": "https://images.unsplash.com/photo-1718209881007-c0ecdfc00f9d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MDV8MHwxfHNlYXJjaHw0fHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBvcnRyYWl0cyUyMGVtcGxveWVlfGVufDB8fHx8MTc4NzM3MDgzM3ww&ixlib=rb-4.1.0&q=85",
123|        "description": "Professional male staff portrait"
124|      },
125|      {
126|        "role": "Marcus Vance (Financial Analyst)",
127|        "url": "https://images.pexels.com/photos/17582358/pexels-photo-17582358.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
128|        "description": "Businessman at modern office desk"
129|      }
130|    ],
131|    "workspace_scenes": [
132|      {
133|        "name": "Auth Hero Scene / Dayflow HQ",
134|        "url": "https://images.unsplash.com/photo-1556761175-4b46a572b786?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTV8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB3b3Jrc3BhY2UlMjB0ZWFtfGVufDB8fHx8MTc4NzM3MDgzM3ww&ixlib=rb-4.1.0&q=85",
135|        "description": "Modern bright collaborative tech office for authentication background showcase"
136|      },
137|      {
138|        "name": "Team Activity Overview",
139|        "url": "https://images.unsplash.com/photo-1559136555-9303baea8ebd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTV8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBvZmZpY2UlMjB3b3Jrc3BhY2UlMjB0ZWFtfGVufDB8fHx8MTc4NzM3MDgzM3ww&ixlib=rb-4.1.0&q=85",
140|        "description": "Team collaboration space in open loft"
141|      }
142|    ]
143|  },
144|  "modules_and_pages": {
145|    "auth": {
146|      "path": "/auth",
147|      "views": ["Sign In", "Sign Up", "Forgot Password / Reset Demo"],
148|      "fields": ["Employee ID (e.g., EMP-1042)", "Work Email", "Password", "Role (Admin/HR Officer vs Employee)", "Full Name", "Department"],
149|      "test_ids": {
150|        "signin_tab": "auth-signin-tab",
151|        "signup_tab": "auth-signup-tab",
152|        "email_input": "auth-email-input",
153|        "password_input": "auth-password-input",
154|        "empid_input": "auth-empid-input",
155|        "role_select": "auth-role-select",
156|        "submit_btn": "auth-submit-btn",
157|        "quick_login_admin": "quick-login-admin-btn",
158|        "quick_login_employee": "quick-login-employee-btn"
159|      }
160|    },
161|    "employee_dashboard": {
162|      "path": "/dashboard",
163|      "role": "employee",
164|      "features": [
165|        "Live Check-In / Check-Out Widget with Realtime Elapsed Timer & Location tag",
166|        "Quick Action Cards: My Profile, Attendance History, Apply Leave, Salary Slip",
167|        "Upcoming Holidays & Company Calendar",
168|        "My Leave Balance (Paid: 14/18, Sick: 5/10, Casual: 3/6)",
169|        "Recent Activity Stream (Attendance log, Leave approval notifications, Payroll release)"
170|      ]
171|    },
172|    "admin_dashboard": {
173|      "path": "/admin/dashboard",
174|      "role": "admin",
175|      "features": [
176|        "Headcount KPI Scorecard (Total Staff: 142, Present Today: 128, On Leave: 9, Remote: 5)",
177|        "Realtime Attendance Punch Log with Instant Status Badges",
178|        "Pending Leave Approvals Queue with 1-click Quick Approve/Reject & Remark modal",
179|        "Employee Directory table with quick search, department filter, and direct switch/view profile action",
180|        "Department Distribution Chart & Monthly Attendance Rate Chart"
181|      ]
182|    },
183|    "attendance_management": {
184|      "path": "/attendance",
185|      "views": ["Daily Punch Matrix", "Weekly View", "Monthly Calendar Grid", "Admin Master Attendance Log"],
186|      "features": [
187|        "Employee view: Check-in, check-out button, daily punch timestamps, working hours calculation, overtime indicator",
188|        "Admin view: Full organization daily sheet, filter by date/department/status (Present, Absent, Half-day, Leave), export CSV mockup",
189|        "Manual punch correction request flow"
190|      ]
191|    },
192|    "leave_management": {
193|      "path": "/leaves",
194|      "features": [
195|        "Apply Leave Modal/Form: Leave Type (Paid Annual, Sick, Casual, Maternity/Paternity, Unpaid), Start Date, End Date, Reason/Remarks",
196|        "My Applications Timeline & Statuses: Pending (Yellow/Blue), Approved (Emerald), Rejected (Crimson with Admin comment)",
197|        "Admin Approval Center: Review pending leaves with applicant tenure, team overlap warning, Approve/Reject action with mandatory/optional comment"
198|      ]
199|    },
200|    "profile_management": {
201|      "path": "/profile",
202|      "features": [
203|        "Tabbed Structure: 1. Personal Details, 2. Job & Department, 3. Salary & Compensation, 4. Official Documents & ID Verification",
204|        "Role-Based Editing: Employee can update Phone, Emergency Contact, Address, Bio, and Avatar; Admin can edit Designation, Department, Base Pay, Allowance, Role, and Employment Status",
205|        "Profile completion progress ring (92% complete)",
206|        "Employee switch bar for Admin to inspect any staff member's profile directly"
207|      ]
208|    },
209|    "payroll_management": {
210|      "path": "/payroll",
211|      "features": [
212|        "Employee view: Monthly Payslip breakdown (Basic Salary, HRA, Special Allowance, PF deduction, Professional Tax, Net Payable), Download PDF action simulator",
213|        "Admin view: Payroll master register, update employee salary structure, batch process payroll status (Draft -> Reviewed -> Approved -> Disbursed), Summary total expenditure chart"
214|      ]
215|    }
216|  },
217|  "interactive_and_test_requirements": {
218|    "data_testids_mandatory": true,
219|    "state_persistence": "Store user session, attendance punches, and leave applications in localStorage so demo interactions persist across reloads",
220|    "role_switcher": "Floating or Navbar role switcher banner allowing instant toggle between 'Sarah Jenkins (Employee)' and 'Alex Mercer (Admin / HR Lead)' for seamless evaluation",
221|    "toasts": "Sonner toasts for all critical actions: Check-in recorded, Leave application submitted, Leave approved/rejected, Profile updated, Salary structure saved"
222|  },
223|  "UNIVERSAL GUIDELINES FOR MAIN AGENT": [
224|    "Design with precision: use clean white backgrounds (#FFFFFF), light slate canvas (#F8FAFC), crisp 1px borders (#E2E8F0), and high-contrast typography.",
225|    "Do not use dark backgrounds as gradients; use solid, crisp white and slate cards with rich typography.",
226|    "Ensure every interactive button, input, tab, select, and status badge includes an explicit 'data-testid' attribute in kebab-case.",
227|    "Include realistic data with 8+ employee records across Engineering, Design, Product, Sales, and HR with realistic portraits.",
228|    "Provide interactive Check-In / Check-Out mechanics with live status badge update and time tracking.",
229|    "Provide Leave Application dialog and Admin Leave Approval drawer with status transitions.",
230|    "Provide Salary Structure viewer with itemized pay slip and Admin edit modal for basic/allowance adjustments.",
231|    "Implement Sonner toast notifications for user feedback on all actions.",
232|    "Always maintain clean mobile responsiveness with collapsable sidebar navigation and fluid tables."
233|  ]
234|}
235|
[End of file]
