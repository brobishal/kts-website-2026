const express = require("express");
const router = express.Router();
const validate = require("../validation/studentValidation");
const { body } = require("express-validator");

const {
  createStudent,
  deleteStudent,
  getAllStudent,
  getSingleStudentById,
  studentByPagination,
} = require("../controller/student.controller");

router.post(
  "/student",
  validate([
    body("name").notEmpty().withMessage("Please enter a fullname"),
    body("email").notEmpty().withMessage("please eneter the email"),
    body("phone").notEmpty().withMessage("Please enter a phone number"),
    body("address").notEmpty().withMessage("Please enter a address"),
    body("courseName").notEmpty().withMessage("Please enter the course"),
  ]),
  createStudent
);
router.get("/student", studentByPagination);
router.get("/student/:id", getSingleStudentById);
router.delete("/student/:id", deleteStudent);

module.exports = router;
