const express = require("express");
const router = express.Router();
const upload = require("../middlewares/multerConfig");

const {
  createTestimonial,
  deleteTestimonial,
  testimonialPagination,
  updateTestimonial,
  getSingleTestimonialById
  
} = require("../controller/testimonial.controller");

router.post("/testimonial",upload.single("video"), createTestimonial);
router.get("/testimonial", testimonialPagination);
router.put("/testimonial/:id",upload.single("video"),updateTestimonial )
router.delete("/testimonial/:id", deleteTestimonial);
router.get("/testimonial/:id", getSingleTestimonialById);

module.exports = router;
