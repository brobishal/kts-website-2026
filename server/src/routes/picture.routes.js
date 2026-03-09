const express = require("express");
const router = express.Router();
const upload = require("../middlewares/multerConfig");

const {
  createPicture,
  getAllPicture,
  deletePicture,
  updatePicture,
  pictureByPagination,
  getSinglePictureById,
} = require("../controller/picture.controller");

router.post("/picture",upload.single("image"), createPicture);
router.put("/picture/:id",upload.single("image"), updatePicture);
router.get("/picture", pictureByPagination);
router.delete("/picture/:id", deletePicture);
router.get("/picture/:id", getSinglePictureById);

module.exports = router;
