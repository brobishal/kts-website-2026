const express = require("express");
const router = express.Router();
const upload = require("../middlewares/multerConfig");
const {
  createCourse,
  getAllCourse,
  deleteCourse,
  updateCourse,
  getSingleCourseByID,
  getSingleCourseByURL,
  courseByPagination,
} = require("../controller/course.controller");

router.post("/course", upload.single("image"), createCourse);
router.put("/course/:id", upload.single("image"), updateCourse);
router.get("/course", courseByPagination);
router.get("/all-course", getAllCourse);

router.get("/course/:id", getSingleCourseByID);
router.get("/course-url/:url", getSingleCourseByURL);

router.delete("/course/:id", deleteCourse);

module.exports = router;
