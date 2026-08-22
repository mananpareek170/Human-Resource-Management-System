const express = require('express');
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const { protect, restrictTo } = require('../middleware/auth');
const {
  generatePayrollForEmployee, generatePayrollBulk, getPayrolls, getMyPayrolls,
  approvePayroll, markPayrollPaid,
} = require('../controllers/payrollController');

const router = express.Router();

router.use(protect);

router.get('/me', getMyPayrolls);

router.get('/', restrictTo('admin', 'hr'), getPayrolls);

router.post(
  '/generate',
  restrictTo('admin', 'hr'),
  [
    body('employeeId').isMongoId(),
    body('month').isInt({ min: 1, max: 12 }),
    body('year').isInt({ min: 2000 }),
    body('lopDays').optional().isInt({ min: 0 }),
  ],
  validate,
  generatePayrollForEmployee
);

router.post(
  '/generate-bulk',
  restrictTo('admin', 'hr'),
  [body('month').isInt({ min: 1, max: 12 }), body('year').isInt({ min: 2000 })],
  validate,
  generatePayrollBulk
);

router.patch('/:id/approve', restrictTo('admin', 'hr'), approvePayroll);
router.patch(
  '/:id/mark-paid',
  restrictTo('admin', 'hr'),
  [body('paymentReference').optional().isString()],
  validate,
  markPayrollPaid
);

module.exports = router;
