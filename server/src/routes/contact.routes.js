const express = require("express");
const router = express.Router();
const validate = require("../validation/contactValidation");
const { body } = require("express-validator");

const {
  createContact,
  getAllContact,
  deleteContact,
  contactByPagination,
  getSingleContactById,
} = require("../controller/contact.controller");

router.post(
  "/contact",
  validate([
    body("name").notEmpty().withMessage("Please enter the name"),
    body("email").notEmpty().withMessage("Please enter the email"),
    body("subject").notEmpty().withMessage("Please enter the subject"),
  ]),
  createContact
);

router.get("/contact", contactByPagination);
router.delete("/contact/:id", deleteContact);
router.get("/contact/:id", getSingleContactById);
module.exports = router;
