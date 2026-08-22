const asyncHandler = require('express-async-handler');
const Employee = require('../models/Employee');
const User = require('../models/User');

// @desc    Create employee profile (and linked user login) in one step
// @route   POST /api/employees
// @access  Private/Admin,HR
const createEmployee = asyncHandler(async (req, res) => {
  const {
    name, email, password, role,
    employeeCode, department, designation, dateOfJoining,
    contact, statutory, bankDetails, reportingManager,
  } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    res.status(409);
    throw new Error('A user with this email already exists');
  }

  const user = await User.create({ name, email, password, role: role || 'employee' });

  try {
    const employee = await Employee.create({
      user: user._id,
      employeeCode,
      department,
      designation,
      dateOfJoining,
      contact,
      statutory,
      bankDetails,
      reportingManager: reportingManager || undefined,
    });

    user.employee = employee._id;
    await user.save({ validateBeforeSave: false });

    res.status(201).json({ success: true, data: employee });
  } catch (err) {
    // Roll back the user if employee creation fails, so we don't leave an orphan login
    await User.findByIdAndDelete(user._id);
    throw err;
  }
});

// @desc    List employees (paginated, filterable by department/status)
// @route   GET /api/employees
// @access  Private/Admin,HR
const getEmployees = asyncHandler(async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.min(100, parseInt(req.query.limit, 10) || 20);
  const filter = {};
  if (req.query.department) filter.department = req.query.department;
  if (req.query.status) filter.employmentStatus = req.query.status;

  const [employees, total] = await Promise.all([
    Employee.find(filter)
      .populate('user', 'name email role isActive')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    Employee.countDocuments(filter),
  ]);

  res.json({
    success: true,
    data: employees,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  });
});

// @desc    Get a single employee
// @route   GET /api/employees/:id
// @access  Private (self, or Admin/HR)
const getEmployee = asyncHandler(async (req, res) => {
  const employee = await Employee.findById(req.params.id).populate('user', 'name email role isActive');
  if (!employee) {
    res.status(404);
    throw new Error('Employee not found');
  }

  const isSelf = req.user.employee && req.user.employee.toString() === employee._id.toString();
  if (!isSelf && !['admin', 'hr'].includes(req.user.role)) {
    res.status(403);
    throw new Error('Not authorized to view this employee record');
  }

  res.json({ success: true, data: employee });
});

// @desc    Update employee profile fields
// @route   PATCH /api/employees/:id
// @access  Private/Admin,HR
const updateEmployee = asyncHandler(async (req, res) => {
  const allowedFields = [
    'department', 'designation', 'dateOfExit', 'employmentStatus',
    'contact', 'statutory', 'bankDetails', 'reportingManager',
  ];
  const updates = {};
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) updates[field] = req.body[field];
  });

  const employee = await Employee.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });
  if (!employee) {
    res.status(404);
    throw new Error('Employee not found');
  }

  res.json({ success: true, data: employee });
});

// @desc    Deactivate an employee (soft delete — preserves payroll history)
// @route   DELETE /api/employees/:id
// @access  Private/Admin
const deactivateEmployee = asyncHandler(async (req, res) => {
  const employee = await Employee.findByIdAndUpdate(
    req.params.id,
    { employmentStatus: 'terminated', dateOfExit: new Date() },
    { new: true }
  );
  if (!employee) {
    res.status(404);
    throw new Error('Employee not found');
  }

  await User.findByIdAndUpdate(employee.user, { isActive: false });

  res.json({ success: true, data: employee });
});

module.exports = { createEmployee, getEmployees, getEmployee, updateEmployee, deactivateEmployee };
