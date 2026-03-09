const express = require("express");
const router = express.Router();
const upload = require("../middlewares/multerConfig");
const {
  createBlog,
  updateBlog,
  getAllBlog,
  deleteBlog,
  getSingleBlogById,
  getSingleBlogByUrl,
  blogByPagination,
  blogByPaginationAndSearch
} = require("../controller/blog.contoller");

router.post("/blog", upload.single("image"), createBlog);
router.put("/blog/:id", upload.single("image"), updateBlog);
// router.get("/blog", getAllBlog);
router.delete("/blog/:id", deleteBlog);

router.get("/blog/:id", getSingleBlogById);
router.get("/blog-url/:url", getSingleBlogByUrl);
router.get("/blog", blogByPagination);
router.get("/blog-search", blogByPaginationAndSearch);


module.exports = router;
