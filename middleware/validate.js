const { validationResult } = require('express-validator');

function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400);
    return next(new Error(errors.array().map((e) => `${e.path}: ${e.msg}`).join('; ')));
  }
  next();
}

module.exports = validate;
