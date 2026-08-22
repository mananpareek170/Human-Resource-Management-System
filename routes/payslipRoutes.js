const express = require('express');
const { protect } = require('../middleware/auth');
const { downloadPayslip } = require('../controllers/payslipController');

const router = express.Router();

router.use(protect);
router.get('/:payrollId', downloadPayslip);

module.exports = router;
