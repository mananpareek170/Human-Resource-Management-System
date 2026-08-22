/**
 * Indian payroll statutory calculations: PF, ESI, Professional Tax, and TDS
 * (income tax deducted at source) under both new and old regimes.
 *
 * NOTE: Slabs below reflect commonly used FY2025-26 rules as a sensible
 * default. Tax law changes yearly — before going live, verify current
 * slabs, PF/ESI ceilings, and state-wise PT tables against the latest
 * CBDT/EPFO/ESIC notifications and update the constants here accordingly.
 */

const PF_WAGE_CEILING = 15000; // employer/employee PF is often capped on this "PF wages" ceiling
const ESI_GROSS_THRESHOLD = 21000; // ESI applicable only if gross wages <= this per month

// Simplified monthly Professional Tax slabs by state code. Extend as needed.
const PROFESSIONAL_TAX_SLABS = {
  GJ: [
    { upTo: 12000, tax: 0 },
    { upTo: Infinity, tax: 200 },
  ],
  MH: [
    { upTo: 7500, tax: 0 },
    { upTo: 10000, tax: 175 },
    { upTo: Infinity, tax: 200 }, // Feb is 300 in Maharashtra; simplified here
  ],
  KA: [
    { upTo: 15000, tax: 0 },
    { upTo: Infinity, tax: 200 },
  ],
  DEFAULT: [{ upTo: Infinity, tax: 0 }],
};

function calculatePF({ basic, pfApplicable, pfEmployeePercent }) {
  if (!pfApplicable) return { employeePF: 0, employerPF: 0 };
  const pfWage = Math.min(basic, PF_WAGE_CEILING);
  const employeePF = Math.round((pfWage * pfEmployeePercent) / 100);
  const employerPF = Math.round((pfWage * 12) / 100); // employer share commonly fixed at 12%
  return { employeePF, employerPF };
}

function calculateESI({ grossMonthly, esiApplicable, esiEmployeePercent }) {
  if (!esiApplicable || grossMonthly > ESI_GROSS_THRESHOLD) {
    return { employeeESI: 0, employerESI: 0 };
  }
  const employeeESI = Math.round((grossMonthly * esiEmployeePercent) / 100);
  const employerESI = Math.round((grossMonthly * 3.25) / 100); // employer ESI ~3.25%
  return { employeeESI, employerESI };
}

function calculateProfessionalTax(grossMonthly, stateCode = 'DEFAULT') {
  const slabs = PROFESSIONAL_TAX_SLABS[stateCode] || PROFESSIONAL_TAX_SLABS.DEFAULT;
  const slab = slabs.find((s) => grossMonthly <= s.upTo);
  return slab ? slab.tax : 0;
}

/** New regime slabs, FY2025-26 (annual taxable income after standard deduction). */
function newRegimeTax(taxableAnnualIncome) {
  const slabs = [
    { upTo: 400000, rate: 0 },
    { upTo: 800000, rate: 5 },
    { upTo: 1200000, rate: 10 },
    { upTo: 1600000, rate: 15 },
    { upTo: 2000000, rate: 20 },
    { upTo: 2400000, rate: 25 },
    { upTo: Infinity, rate: 30 },
  ];
  return computeSlabTax(taxableAnnualIncome, slabs);
}

/** Old regime slabs (unchanged for several years; below 60 age group). */
function oldRegimeTax(taxableAnnualIncome) {
  const slabs = [
    { upTo: 250000, rate: 0 },
    { upTo: 500000, rate: 5 },
    { upTo: 1000000, rate: 20 },
    { upTo: Infinity, rate: 30 },
  ];
  return computeSlabTax(taxableAnnualIncome, slabs);
}

function computeSlabTax(income, slabs) {
  let tax = 0;
  let lastCap = 0;
  for (const slab of slabs) {
    if (income > lastCap) {
      const taxableInSlab = Math.min(income, slab.upTo) - lastCap;
      tax += (taxableInSlab * slab.rate) / 100;
      lastCap = slab.upTo;
    } else break;
  }
  return tax;
}

/** Section 87A rebate: full rebate if taxable income at/under threshold. */
function applyRebate(tax, taxableAnnualIncome, regime) {
  const rebateThreshold = regime === 'new' ? 1200000 : 500000;
  const rebateCap = regime === 'new' ? 60000 : 12500;
  if (taxableAnnualIncome <= rebateThreshold) {
    return Math.max(0, tax - rebateCap);
  }
  return tax;
}

function applyCess(tax) {
  return tax * 1.04; // 4% Health & Education cess
}

/**
 * Projects annual gross from a monthly gross, applies deductions/exemptions,
 * computes annual tax, and returns the monthly TDS to withhold.
 *
 * @param {number} monthlyGrossEarnings - current month's gross earnings
 * @param {string} regime - 'old' | 'new'
 * @param {object} declaredInvestments - from TaxDeclaration (only used for old regime)
 * @param {number} monthsRemainingIncludingCurrent - for spreading tax evenly across the FY
 */
function computeMonthlyTDS({
  monthlyGrossEarnings,
  regime = 'new',
  declaredInvestments = {},
  monthsRemainingIncludingCurrent = 12,
}) {
  const projectedAnnualGross = monthlyGrossEarnings * 12;
  const standardDeduction = 50000;

  let taxableAnnualIncome = projectedAnnualGross - standardDeduction;

  if (regime === 'old') {
    const {
      section80C = 0,
      section80D = 0,
      section80CCD1B = 0,
      homeLoanInterest = 0,
      hraExemptionClaimed = 0,
      other = 0,
    } = declaredInvestments;
    const cappedSection80C = Math.min(section80C, 150000);
    const cappedHomeLoan = Math.min(homeLoanInterest, 200000);
    const cappedNPS = Math.min(section80CCD1B, 50000);
    taxableAnnualIncome -=
      cappedSection80C + section80D + cappedNPS + cappedHomeLoan + hraExemptionClaimed + other;
  }

  taxableAnnualIncome = Math.max(0, taxableAnnualIncome);

  let annualTax = regime === 'new' ? newRegimeTax(taxableAnnualIncome) : oldRegimeTax(taxableAnnualIncome);
  annualTax = applyRebate(annualTax, taxableAnnualIncome, regime);
  annualTax = applyCess(annualTax);

  const tdsPerMonth = Math.round(annualTax / Math.max(1, monthsRemainingIncludingCurrent));

  return {
    projectedAnnualGross,
    projectedAnnualTaxableIncome: Math.round(taxableAnnualIncome),
    projectedAnnualTax: Math.round(annualTax),
    tdsPerMonth,
  };
}

module.exports = {
  calculatePF,
  calculateESI,
  calculateProfessionalTax,
  computeMonthlyTDS,
  PF_WAGE_CEILING,
  ESI_GROSS_THRESHOLD,
};
