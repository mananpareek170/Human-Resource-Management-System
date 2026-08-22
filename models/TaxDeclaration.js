const mongoose = require('mongoose');

const taxDeclarationSchema = new mongoose.Schema(
  {
    employee: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee', required: true },
    financialYear: { type: String, required: true }, // e.g. "2025-26"
    regime: { type: String, enum: ['old', 'new'], default: 'new' },
    declaredInvestments: {
      section80C: { type: Number, default: 0, max: 150000 }, // PF, ELSS, life insurance, etc.
      section80D: { type: Number, default: 0 }, // health insurance premium
      section80CCD1B: { type: Number, default: 0, max: 50000 }, // NPS additional
      hraExemptionClaimed: { type: Number, default: 0 },
      homeLoanInterest: { type: Number, default: 0, max: 200000 },
      standardDeduction: { type: Number, default: 50000 },
      other: { type: Number, default: 0 },
    },
    proofsSubmitted: { type: Boolean, default: false },
    verifiedByHR: { type: Boolean, default: false },
    verifiedAt: { type: Date },
  },
  { timestamps: true }
);

taxDeclarationSchema.index({ employee: 1, financialYear: 1 }, { unique: true });

module.exports = mongoose.model('TaxDeclaration', taxDeclarationSchema);
