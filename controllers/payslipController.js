const asyncHandler = require('express-async-handler');
const Payroll = require('../models/Payroll');
const Employee = require('../models/Employee');
const { generatePayslipPDF } = require('../utils/payslipGenerator');

// @desc    Download a payslip PDF for a given payroll record
// @route   GET /api/payslips/:payrollId
// @access  Private (self, or Admin/HR)
const downloadPayslip = asyncHandler(async (req, res) => {
  const payroll = await Payroll.findById(req.params.payrollId).populate({
    path: 'employee',
    populate: { path: 'user', select: 'name email' },
  });

  if (!payroll) {
    res.status(404);
    throw new Error('Payroll record not found');
  }

  const employee = payroll.employee;
  const isSelf = req.user.employee && req.user.employee.toString() === employee._id.toString();
  if (!isSelf && !['admin', 'hr'].includes(req.user.role)) {
    res.status(403);
    throw new Error('Not authorized to view this payslip');
  }

  if (payroll.status === 'draft') {
    res.status(409);
    throw new Error('Payslip is not available until payroll is approved');
  }

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader(
    'Content-Disposition',
    `attachment; filename="payslip-${employee.employeeCode}-${payroll.month}-${payroll.year}.pdf"`
  );

  await generatePayslipPDF(
    {
      payroll,
      employee,
      user: employee.user,
      company: {
        name: process.env.COMPANY_NAME,
        address: process.env.COMPANY_ADDRESS,
      },
    },
    res
  );
});

module.exports = { downloadPayslip };
