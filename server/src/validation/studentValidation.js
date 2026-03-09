const express = require("express");
const { validationResult } = require("express-validator");

// can be resused by many routes

 const validate = (validations) => {
  // sequential processing, stops running validations chain if one fails.

  return async (req, res, next) => {
    for (const validation of validations) {
      const result = await validation.run(req);
      if (!result.isEmpty()) {
        return res.status(400).json({ error: result.array() });
      }
    }
    next();
  };
};

module.exports = validate;


