const Course = require("../models/course");
const slugify = require("slugify");

exports.createCourse = async (req, res) => {
  const image = req.file ? req.file.path : null;

  try {
    const {
      title,
      metaTitle,
      metaDescription,
      url,
      category,
      imageAlt,
      content,
    } = req.body;
    if (
      !title ||
      !metaTitle ||
      !metaDescription ||
      !url ||
      !imageAlt ||
      !category ||
      !content
    ) {
      return res.status(400).json({
        message: "Please provide all fields",
      });
    }

    await Course.create({
      title,
      metaTitle,
      metaDescription,
      url: slugify(url, {
        replacement: "-", // replace spaces with replacement character, defaults to `-`
        lower: true, // convert to lower case, defaults to `false`
        trim: true, // trim leading and trailing replacement chars, defaults to `true`
      }),
      category,
      image: image,
      imageAlt,
      content,
    });

    return res.status(201).json({
      message: "Course created successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on create course controller",
      error: error.message,
    });
  }
};

exports.getAllCourse = async (req, res) => {
  try {
    const courses = await Course.findAll();
    return res.status(200).json(courses);
  } catch (error) {
    return res.status(500).json({
      message: "Error on get all course controller",
      error: error.message,
    });
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    const { id } = req.params;
    await Course.destroy({
      where: {
        id: id,
      },
    });

    return res.status(200).json({
      message: "Course deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on delete course controller",
      error: error.message,
    });
  }
};

exports.updateCourse = async (req, res) => {
  const image = req.file ? req.file.path : null; // Get the file path if an image is uploaded

  try {
    const { id } = req.params;

    const {
      title,
      metaTitle,
      metaDescription,
      url,
      category,
      imageAlt,
      content,
    } = req.body;

    const course = await Course.findOne({
      where: {
        id: id,
      },
    });

    course.title = title || course.title;
    course.metaTitle = metaTitle || course.metaTitle;
    course.metaDescription = metaDescription || course.metaDescription;
    course.url = url || course.url;
    course.category = category || course.category;
    course.image = image || course.image;
    course.imageAlt = imageAlt || course.imageAlt;
    course.content = content || course.content;
    await course.save();

    return res.status(200).json({
      message: "Course updated successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on update course controller",
      error: error.message,
    });
  }
};

exports.getSingleCourseByID = async (req, res) => {
  try {
    const { id } = req.params;
    const course = await Course.findOne({
      where: {
        id: id,
      },
    });

    return res.status(200).json({
      course: course,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on get single course controller",
      error: error.message,
    });
  }
};

exports.getSingleCourseByURL = async (req, res) => {
  try {
    const { url } = req.params;
    const course = await Course.findOne({
      where: {
        url: url,
      },
    });

    return res.status(200).json({
      course: course,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on get single course controller",
      error: error.message,
    });
  }
};

exports.courseByPagination = async (req, res) => {
  let { page, limit } = req.query;

  page = parseInt(page);
  limit = parseInt(limit);
  try {
    const course = await Course.findAndCountAll({
      offset: (page - 1) * limit,
      limit: limit,
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({
      currentPage: page,
      totalPages: Math.ceil(course.count / limit),
      totalResults: course.count,
      results: course.rows,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on pagiantion course controller",
    });
  }
};
