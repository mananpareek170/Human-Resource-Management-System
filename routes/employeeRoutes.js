const express = require('express');
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const { protect, restrictTo } = require('../middleware/auth');
const {
  createEmployee, getEmployees, getEmployee, updateEmployee, deactivateEmployee,
} = require('../controllers/employeeController');
const { setSalaryStructure, getSalaryStructures } = require('../controllers/salaryController');
const {
  upsertTaxDeclaration, getTaxDeclaration,
} = require('../controllers/taxDeclarationController');

const router = express.Router();

router.use(protect);

router
  .route('/')
  .get(restrictTo('admin', 'hr'), getEmployees)
  .post(
    restrictTo('admin', 'hr'),
    [
      body('name').trim().notEmpty(),
      body('email').isEmail(),
      body('password').isLength({ min: 8 }),
      body('employeeCode').trim().notEmpty(),
      body('department').trim().notEmpty(),
      body('designation').trim().notEmpty(),
      body('dateOfJoining').isISO8601().toDate(),
    ],
    validate,
    createEmployee
  );

router
  .route('/:id')
  .get(getEmployee) // access check for self vs admin/hr happens in controller
  .patch(restrictTo('admin', 'hr'), updateEmployee)
  .delete(restrictTo('admin'), deactivateEmployee);

router
  .route('/:employeeId/salary-structure')
  .get(getSalaryStructures)
  .post(
    restrictTo('admin', 'hr'),
    [
      body('annualCTC').isFloat({ min: 0 }),
      body('earnings.basic').isFloat({ min: 0 }),
      body('earnings.hra').isFloat({ min: 0 }),
    ],
    validate,
    setSalaryStructure
  );

router
  .route('/:employeeId/tax-declaration/:financialYear')
  .get(getTaxDeclaration)
  .put(
    [body('regime').optional().isIn(['old', 'new'])],
    validate,
    upsertTaxDeclaration
  );

module.exports = router;
