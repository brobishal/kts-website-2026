const express = require("express");
const router = express.Router();
const upload = require("../middlewares/multerConfig");

const {
  createNewsEvent,
  getAllNewsEvent,
  deleteNews,
  updateNewsEvent,
  getSingleNewsAndEventById,
} = require("../controller/newsevent.controller");

router.post("/news-event", upload.single("image"), createNewsEvent);
router.get("/news-event", getAllNewsEvent);
router.delete("/news-event/:id", deleteNews);
router.put("/news-event/:id", upload.single("image"), updateNewsEvent);
router.get("/news-event/:id", getSingleNewsAndEventById);

module.exports = router;
