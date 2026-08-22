const mongoose = require('mongoose');

const payrollSchema = new mongoose.Schema(
  {
    employee: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee', required: true },
    month: { type: Number, required: true, min: 1, max: 12 },
    year: { type: Number, required: true },
    salaryStructure: { type: mongoose.Schema.Types.ObjectId, ref: 'SalaryStructure', required: true },
    daysInMonth: { type: Number, required: true },
    paidDays: { type: Number, required: true }, // after unpaid leave adjustment
    lopDays: { type: Number, default: 0 }, // loss of pay days

    earnings: {
      basic: { type: Number, required: true },
      hra: { type: Number, required: true },
      conveyanceAllowance: { type: Number, default: 0 },
      medicalAllowance: { type: Number, default: 0 },
      specialAllowance: { type: Number, default: 0 },
      otherAllowances: { type: Number, default: 0 },
      grossEarnings: { type: Number, required: true },
    },

    deductions: {
      pf: { type: Number, default: 0 },
      esi: { type: Number, default: 0 },
      professionalTax: { type: Number, default: 0 },
      tds: { type: Number, default: 0 },
      otherDeductions: { type: Number, default: 0 },
      totalDeductions: { type: Number, required: true },
    },

    netPay: { type: Number, required: true },

    taxComputation: {
      financialYear: { type: String },
      regime: { type: String, enum: ['old', 'new'] },
      projectedAnnualGross: { type: Number },
      projectedAnnualTaxableIncome: { type: Number },
      projectedAnnualTax: { type: Number },
      tdsPerMonth: { type: Number },
    },

    status: {
      type: String,
      enum: ['draft', 'approved', 'paid', 'on_hold'],
      default: 'draft',
    },
    generatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    paidOn: { type: Date },
    paymentReference: { type: String, trim: true },
    remarks: { type: String, trim: true },
  },
  { timestamps: true }
);

payrollSchema.index({ employee: 1, month: 1, year: 1 }, { unique: true });
payrollSchema.index({ year: 1, month: 1, status: 1 });

module.exports = mongoose.model('Payroll', payrollSchema);
