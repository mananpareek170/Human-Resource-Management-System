const asyncHandler = require('express-async-handler');
const TaxDeclaration = require('../models/TaxDeclaration');

// @desc    Create or update an employee's tax declaration for a financial year
// @route   PUT /api/employees/:employeeId/tax-declaration/:financialYear
// @access  Private (self, or Admin/HR)
const upsertTaxDeclaration = asyncHandler(async (req, res) => {
  const { employeeId, financialYear } = req.params;

  const isSelf = req.user.employee && req.user.employee.toString() === employeeId;
  if (!isSelf && !['admin', 'hr'].includes(req.user.role)) {
    res.status(403);
    throw new Error('Not authorized to modify this tax declaration');
  }

  const { regime, declaredInvestments } = req.body;

  const declaration = await TaxDeclaration.findOneAndUpdate(
    { employee: employeeId, financialYear },
    {
      employee: employeeId,
      financialYear,
      regime,
      declaredInvestments,
      // Self-service edits reset HR verification; HR/admin edits can re-verify separately
      ...(isSelf ? { verifiedByHR: false, proofsSubmitted: false } : {}),
    },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
  );

  res.json({ success: true, data: declaration });
});

// @desc    Get an employee's tax declaration for a financial year
// @route   GET /api/employees/:employeeId/tax-declaration/:financialYear
// @access  Private (self, or Admin/HR)
const getTaxDeclaration = asyncHandler(async (req, res) => {
  const { employeeId, financialYear } = req.params;

  const isSelf = req.user.employee && req.user.employee.toString() === employeeId;
  if (!isSelf && !['admin', 'hr'].includes(req.user.role)) {
    res.status(403);
    throw new Error('Not authorized to view this tax declaration');
  }

  const declaration = await TaxDeclaration.findOne({ employee: employeeId, financialYear });
  if (!declaration) {
    res.status(404);
    throw new Error('No tax declaration found for this financial year');
  }
  res.json({ success: true, data: declaration });
});

// @desc    HR verifies a submitted tax declaration (locks it in for TDS calculation)
// @route   PATCH /api/tax-declarations/:id/verify
// @access  Private/Admin,HR
const verifyTaxDeclaration = asyncHandler(async (req, res) => {
  const declaration = await TaxDeclaration.findByIdAndUpdate(
    req.params.id,
    { verifiedByHR: true, verifiedAt: new Date() },
    { new: true }
  );
  if (!declaration) {
    res.status(404);
    throw new Error('Tax declaration not found');
  }
  res.json({ success: true, data: declaration });
});

module.exports = { upsertTaxDeclaration, getTaxDeclaration, verifyTaxDeclaration };
