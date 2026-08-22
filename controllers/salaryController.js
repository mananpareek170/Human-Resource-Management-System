const asyncHandler = require('express-async-handler');
const SalaryStructure = require('../models/SalaryStructure');
const Employee = require('../models/Employee');

// @desc    Assign/update a salary structure for an employee (creates a new
//          effective-dated record; previous ones are kept for payroll history)
// @route   POST /api/employees/:employeeId/salary-structure
// @access  Private/Admin,HR
const setSalaryStructure = asyncHandler(async (req, res) => {
  const employee = await Employee.findById(req.params.employeeId);
  if (!employee) {
    res.status(404);
    throw new Error('Employee not found');
  }

  const {
    effectiveFrom, annualCTC, earnings, employerContributions, deductionRules,
  } = req.body;

  // Deactivate previous active structure(s) for this employee
  await SalaryStructure.updateMany({ employee: employee._id, isActive: true }, { isActive: false });

  const structure = await SalaryStructure.create({
    employee: employee._id,
    effectiveFrom: effectiveFrom || new Date(),
    annualCTC,
    earnings,
    employerContributions,
    deductionRules,
    isActive: true,
  });

  res.status(201).json({ success: true, data: structure });
});

// @desc    Get salary structure history for an employee
// @route   GET /api/employees/:employeeId/salary-structure
// @access  Private (self, or Admin/HR)
const getSalaryStructures = asyncHandler(async (req, res) => {
  const isSelf = req.user.employee && req.user.employee.toString() === req.params.employeeId;
  if (!isSelf && !['admin', 'hr'].includes(req.user.role)) {
    res.status(403);
    throw new Error('Not authorized to view this salary structure');
  }

  const structures = await SalaryStructure.find({ employee: req.params.employeeId }).sort({
    effectiveFrom: -1,
  });
  res.json({ success: true, data: structures });
});

module.exports = { setSalaryStructure, getSalaryStructures };
