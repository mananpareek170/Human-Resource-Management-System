const express = require('express');
const { protect, restrictTo } = require('../middleware/auth');
const { verifyTaxDeclaration } = require('../controllers/taxDeclarationController');

const router = express.Router();

router.use(protect);

router.patch('/:id/verify', restrictTo('admin', 'hr'), verifyTaxDeclaration);

module.exports = router;
