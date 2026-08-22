const asyncHandler = require('express-async-handler');
const Payroll = require('../models/Payroll');
const Employee = require('../models/Employee');
const SalaryStructure = require('../models/SalaryStructure');
const TaxDeclaration = require('../models/TaxDeclaration');
const {
  calculatePF, calculateESI, calculateProfessionalTax, computeMonthlyTDS,
} = require('../utils/taxCalculator');

// Indian financial year runs April(4) - March(3 next year).
function getFinancialYear(month, year) {
  return month >= 4 ? `${year}-${String(year + 1).slice(2)}` : `${year - 1}-${String(year).slice(2)}`;
}

// Position of this month within the FY (April = 1 ... March = 12), used to
// spread the projected annual tax evenly across remaining pay cycles.
function monthsRemainingInFY(month) {
  const positionInFY = month >= 4 ? month - 3 : month + 9;
  return 12 - positionInFY + 1;
}

async function buildPayrollForEmployee({ employee, month, year, lopDays = 0, generatedBy }) {
  const payrollDate = new Date(year, month - 1, 1);

  const structure = await SalaryStructure.findOne({
    employee: employee._id,
    effectiveFrom: { $lte: payrollDate },
  }).sort({ effectiveFrom: -1 });

  if (!structure) {
    throw new Error(`No salary structure found for employee ${employee.employeeCode} as of ${month}/${year}`);
  }

  const daysInMonth = new Date(year, month, 0).getDate();
  const paidDays = daysInMonth - lopDays;
  const payProrationFactor = paidDays / daysInMonth;

  const e = structure.earnings;
  const proratedEarnings = {
    basic: round2(e.basic * payProrationFactor),
    hra: round2(e.hra * payProrationFactor),
    conveyanceAllowance: round2(e.conveyanceAllowance * payProrationFactor),
    medicalAllowance: round2(e.medicalAllowance * payProrationFactor),
    specialAllowance: round2(e.specialAllowance * payProrationFactor),
    otherAllowances: round2(e.otherAllowances * payProrationFactor),
  };
  const grossEarnings = round2(Object.values(proratedEarnings).reduce((a, b) => a + b, 0));

  const { employeePF } = calculatePF({
    basic: proratedEarnings.basic,
    pfApplicable: structure.deductionRules.pfApplicable,
    pfEmployeePercent: structure.deductionRules.pfEmployeePercent,
  });

  const { employeeESI } = calculateESI({
    grossMonthly: grossEarnings,
    esiApplicable: structure.deductionRules.esiApplicable,
    esiEmployeePercent: structure.deductionRules.esiEmployeePercent,
  });

  const professionalTax = calculateProfessionalTax(
    grossEarnings,
    structure.deductionRules.professionalTaxState
  );

  const financialYear = getFinancialYear(month, year);
  const taxDeclaration = await TaxDeclaration.findOne({ employee: employee._id, financialYear });
  const regime = taxDeclaration?.regime || 'new';

  const taxResult = computeMonthlyTDS({
    monthlyGrossEarnings: grossEarnings,
    regime,
    declaredInvestments: taxDeclaration?.declaredInvestments || {},
    monthsRemainingIncludingCurrent: monthsRemainingInFY(month),
  });

  const totalDeductions = round2(employeePF + employeeESI + professionalTax + taxResult.tdsPerMonth);
  const netPay = round2(grossEarnings - totalDeductions);

  return {
    employee: employee._id,
    month,
    year,
    salaryStructure: structure._id,
    daysInMonth,
    paidDays,
    lopDays,
    earnings: { ...proratedEarnings, grossEarnings },
    deductions: {
      pf: employeePF,
      esi: employeeESI,
      professionalTax,
      tds: taxResult.tdsPerMonth,
      otherDeductions: 0,
      totalDeductions,
    },
    netPay,
    taxComputation: {
      financialYear,
      regime,
      projectedAnnualGross: taxResult.projectedAnnualGross,
      projectedAnnualTaxableIncome: taxResult.projectedAnnualTaxableIncome,
      projectedAnnualTax: taxResult.projectedAnnualTax,
      tdsPerMonth: taxResult.tdsPerMonth,
    },
    status: 'draft',
    generatedBy,
  };
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

// @desc    Generate (or regenerate, while in draft) payroll for one employee for a month
// @route   POST /api/payroll/generate
// @access  Private/Admin,HR
const generatePayrollForEmployee = asyncHandler(async (req, res) => {
  const { employeeId, month, year, lopDays } = req.body;

  const employee = await Employee.findById(employeeId);
  if (!employee) {
    res.status(404);
    throw new Error('Employee not found');
  }

  const existing = await Payroll.findOne({ employee: employeeId, month, year });
  if (existing && existing.status !== 'draft') {
    res.status(409);
    throw new Error(`Payroll for this month is already '${existing.status}' and cannot be regenerated`);
  }

  const payload = await buildPayrollForEmployee({
    employee, month, year, lopDays: lopDays || 0, generatedBy: req.user._id,
  });

  const payroll = existing
    ? await Payroll.findByIdAndUpdate(existing._id, payload, { new: true, runValidators: true })
    : await Payroll.create(payload);

  res.status(existing ? 200 : 201).json({ success: true, data: payroll });
});

// @desc    Bulk-generate payroll for all active employees for a month
// @route   POST /api/payroll/generate-bulk
// @access  Private/Admin,HR
const generatePayrollBulk = asyncHandler(async (req, res) => {
  const { month, year } = req.body;
  const employees = await Employee.find({ employmentStatus: 'active' });

  const results = { created: 0, updated: 0, failed: [] };

  for (const employee of employees) {
    try {
      const existing = await Payroll.findOne({ employee: employee._id, month, year });
      if (existing && existing.status !== 'draft') continue; // skip already finalized

      const payload = await buildPayrollForEmployee({ employee, month, year, generatedBy: req.user._id });

      if (existing) {
        await Payroll.findByIdAndUpdate(existing._id, payload, { runValidators: true });
        results.updated += 1;
      } else {
        await Payroll.create(payload);
        results.created += 1;
      }
    } catch (err) {
      results.failed.push({ employeeCode: employee.employeeCode, reason: err.message });
    }
  }

  res.json({ success: true, data: results });
});

// @desc    List payroll records (filterable by month/year/employee/status)
// @route   GET /api/payroll
// @access  Private/Admin,HR (employees see only their own via /api/payroll/me)
const getPayrolls = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.month) filter.month = Number(req.query.month);
  if (req.query.year) filter.year = Number(req.query.year);
  if (req.query.employeeId) filter.employee = req.query.employeeId;
  if (req.query.status) filter.status = req.query.status;

  const payrolls = await Payroll.find(filter)
    .populate({ path: 'employee', populate: { path: 'user', select: 'name email' } })
    .sort({ year: -1, month: -1 });

  res.json({ success: true, data: payrolls });
});

// @desc    Get the logged-in employee's own payroll history
// @route   GET /api/payroll/me
// @access  Private
const getMyPayrolls = asyncHandler(async (req, res) => {
  if (!req.user.employee) {
    res.status(400);
    throw new Error('This account is not linked to an employee profile');
  }
  const payrolls = await Payroll.find({ employee: req.user.employee })
    .sort({ year: -1, month: -1 })
    .select('-taxComputation');
  res.json({ success: true, data: payrolls });
});

// @desc    Approve a draft payroll record
// @route   PATCH /api/payroll/:id/approve
// @access  Private/Admin,HR
const approvePayroll = asyncHandler(async (req, res) => {
  const payroll = await Payroll.findById(req.params.id);
  if (!payroll) {
    res.status(404);
    throw new Error('Payroll record not found');
  }
  if (payroll.status !== 'draft') {
    res.status(409);
    throw new Error(`Cannot approve payroll in status '${payroll.status}'`);
  }
  payroll.status = 'approved';
  payroll.approvedBy = req.user._id;
  await payroll.save();
  res.json({ success: true, data: payroll });
});

// @desc    Mark an approved payroll as paid
// @route   PATCH /api/payroll/:id/mark-paid
// @access  Private/Admin,HR
const markPayrollPaid = asyncHandler(async (req, res) => {
  const { paymentReference } = req.body;
  const payroll = await Payroll.findById(req.params.id);
  if (!payroll) {
    res.status(404);
    throw new Error('Payroll record not found');
  }
  if (payroll.status !== 'approved') {
    res.status(409);
    throw new Error("Payroll must be 'approved' before it can be marked paid");
  }
  payroll.status = 'paid';
  payroll.paidOn = new Date();
  payroll.paymentReference = paymentReference;
  await payroll.save();
  res.json({ success: true, data: payroll });
});

module.exports = {
  generatePayrollForEmployee,
  generatePayrollBulk,
  getPayrolls,
  getMyPayrolls,
  approvePayroll,
  markPayrollPaid,
};
