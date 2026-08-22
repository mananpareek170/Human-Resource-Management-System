const mongoose = require('mongoose');

// Each record is the salary structure effective from a given date.
// Payroll generation picks the latest structure with effectiveFrom <= payroll month.
const salaryStructureSchema = new mongoose.Schema(
  {
    employee: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee', required: true },
    effectiveFrom: { type: Date, required: true },
    annualCTC: { type: Number, required: true, min: 0 },
    earnings: {
      basic: { type: Number, required: true, min: 0 }, // monthly
      hra: { type: Number, required: true, min: 0 },
      conveyanceAllowance: { type: Number, default: 0 },
      medicalAllowance: { type: Number, default: 0 },
      specialAllowance: { type: Number, default: 0 },
      otherAllowances: { type: Number, default: 0 },
    },
    employerContributions: {
      pf: { type: Number, default: 0 }, // employer PF, part of CTC, not paid to employee
      esi: { type: Number, default: 0 },
      gratuity: { type: Number, default: 0 },
    },
    deductionRules: {
      pfApplicable: { type: Boolean, default: true },
      pfEmployeePercent: { type: Number, default: 12 }, // % of basic
      esiApplicable: { type: Boolean, default: false },
      esiEmployeePercent: { type: Number, default: 0.75 }, // % of gross, only if gross <= threshold
      professionalTaxState: { type: String, default: 'GJ' }, // state code for PT slab lookup
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

salaryStructureSchema.index({ employee: 1, effectiveFrom: -1 });

salaryStructureSchema.virtual('grossMonthly').get(function grossMonthly() {
  const e = this.earnings;
  return (
    e.basic + e.hra + e.conveyanceAllowance + e.medicalAllowance + e.specialAllowance + e.otherAllowances
  );
});

salaryStructureSchema.set('toJSON', { virtuals: true });
salaryStructureSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('SalaryStructure', salaryStructureSchema);
