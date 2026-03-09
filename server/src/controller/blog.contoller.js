const Blog = require("../models/blog");
const { Op } = require("sequelize");
const slugify = require("slugify");

exports.createBlog = async (req, res) => {
  const image = req.file ? req.file.path : null;

  try {
    const { title, metaTitle, metaDescription, url, imageAlt, content } =
      req.body;

    if (!title || !metaTitle || !metaDescription || !url || !content) {
      return res.status(400).json({
        message: "Please provide all fields",
      });
    }

    await Blog.create({
      title,
      metaTitle,
      metaDescription,
      url: slugify(url, {
        replacement: "-", // replace spaces with replacement character, defaults to `-`
        lower: true, // convert to lower case, defaults to `false`
        trim: true, // trim leading and trailing replacement chars, defaults to `true`
      }),
      image: image,
      imageAlt,
      content,
    });

    return res.status(201).json({
      message: "Blog created successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on create blog controller",
      error: error.message,
    });
  }
};

exports.getAllBlog = async (req, res) => {
  try {
    const blogs = await Blog.findAll();
    if (!blogs) {
      return res.status(404).json({
        message: "No blogs found",
      });
    }

    return res.status(200).json({
      message: "Blogs fetched successfully",
      blogs: blogs,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on get all blogs controller",
      error: error.message,
    });
  }
};

exports.getSingleBlogById = async (req, res) => {
  const { id } = req.params;
  try {
    const blog = await Blog.findOne({
      where: {
        id: id,
      },
    });

    return res.status(200).json({
      blog: blog,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on get single blog controller",
      error: error.message,
    });
  }
};

exports.getSingleBlogByUrl = async (req, res) => {
  const { url } = req.params;

  try {
    const blog = await Blog.findOne({
      where: {
        url: url,
      },
    });

    return res.status(200).json({
      blog: blog,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on get single blog controller",
      error: error.message,
    });
  }
};

exports.deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;
    await Blog.destroy({
      where: {
        id: id,
      },
    });

    return res.status(200).json({
      message: "Blog deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on delete blog controller",
      error: error.message,
    });
  }
};

exports.updateBlog = async (req, res) => {
  const image = req.file ? req.file.path : null;

  try {
    const { id } = req.params;
    const { title, metaTitle, metaDescription, url, imageAlt, content } =
      req.body;

    const blog = await Blog.findOne({
      where: {
        id: id,
      },
    });

    blog.title = title || blog.title;
    blog.metaTitle = metaTitle || blog.metaTitle;
    blog.metaDescription = metaDescription || blog.metaDescription;
    blog.url = url || blog.url;
    blog.image = image || blog.image;
    blog.imageAlt = imageAlt || blog.imageAlt;
    blog.content = content || blog.content;
    await blog.save();

    return res.status(200).json({
      message: "Blog updated successfully",
      blog: blog,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on update blog controller",
      error: error.message,
    });
  }
};

exports.blogByPagination = async (req, res) => {
  let { query = "all", page, limit } = req.query;

  //is used to convert the page and limit query parameters from strings to numbers.

  page = parseInt(page);
  limit = parseInt(limit);

  try {
    // Build dynamic filter

    // const whereClause =
    //   query === "all"
    //     ? {}
    //     : {
    //         [Op.or]: [
    //           { category: { [Op.like]: `%${query}%` } },
    //           { title: { [Op.like]: `%${query}%` } },
    //         ],
    //       };

    // Find blogs + total count for pagination
    const blog = await Blog.findAndCountAll({
      offset: (page - 1) * limit,
      limit: limit,
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({
      currentPage: page,
      totalPages: Math.ceil(blog.count / limit),
      totalResults: blog.count,
      results: blog.rows,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on pagination blog controller",
      error: error.message,
    });
  }
};

// exports.blogByPaginationAndSearch = async (req, res) => {
//   let { query = "all", page, limit } = req.query;
//   console.log("thsi is query", query);

//   //is used to convert the page and limit query parameters from strings to numbers.

//   page = parseInt(page);
//   limit = parseInt(limit);

//   console.log(page, limit);
//   try {
//     // Find blogs + total count for pagination
//     const blog = await Blog.findAndCountAll({
//       where: {
//         title: { [Op.like]: `%${query}%` },
//       },
//       offset: (page - 1) * limit,
//       limit: limit,
//       order: [["createdAt", "DESC"]],
//     });

//     return res.status(200).json({
//       currentPage: page,
//       totalPages: Math.ceil(blog.count / limit),
//       totalResults: blog.count,
//       results: blog.rows,
//     });
//   } catch (error) {
//     console.log(error);
//     return res.status(500).json({
//       message: "Error on pagination blog controller",
//       error: error.message,
//     });
//   }
// };


// exports.blogByPaginationAndSearch = async (req, res) => {
//   let { query = "all", page, limit } = req.query;
//   console.log("This is query:", query);

//   page = parseInt(page) || 1;
//   limit = parseInt(limit) || 10;

//   console.log("Page & limit:", page, limit);

//   try {
//     const whereCondition = query === "all"
//       ? {}
//       : { title: { [Op.like]: `%${query}%` } };

//     const blog = await Blog.findAndCountAll({
//       where: whereCondition,
//       offset: (page - 1) * limit,
//       limit: limit,
//       order: [["createdAt", "DESC"]],
//     });

//     return res.status(200).json({
//       currentPage: page,
//       totalPages: Math.ceil(blog.count / limit),
//       totalResults: blog.count,
//       results: blog.rows,
//     });
//   } catch (error) {
//     console.error("Pagination blog error:", error);
//     return res.status(500).json({
//       message: "Error on pagination blog controller",
//       error: error.message,
//     });
//   }
// };



// exports.blogByPaginationAndSearch = async (req, res) => {
//   let { query = "all", page, limit } = req.query;

//   query = query.replace(/^"|"$/g, ""); // Remove surrounding quotes
//   query = query.trim();

//   page = parseInt(page) || 1;
//   limit = parseInt(limit) || 10;

//   try {
//     const whereCondition = query === "all"
//       ? {}
//       : { title: query };

//     const blog = await Blog.findAndCountAll({
//       where: whereCondition,
//       offset: (page - 1) * limit,
//       limit,
//       order: [["createdAt", "DESC"]],
//     });

//     return res.status(200).json({
//       currentPage: page,
//       totalPages: Math.ceil(blog.count / limit),
//       totalResults: blog.count,
//       results: blog.rows,
//     });
//   } catch (error) {
//     console.error(error);
//     return res.status(500).json({
//       message: "Error on pagination blog controller",
//       error: error.message,
//     });
//   }
// };


exports.blogByPaginationAndSearch = async (req, res) => {
  let { query = "all", page, limit } = req.query;

  // Remove quotes and trim
  query = query.replace(/^"|"$/g, "").trim();

  // Parse page & limit
  page = parseInt(page) || 1;
  limit = parseInt(limit) || 10;

  // Check for empty or invalid queries
  const isEmptyQuery = !query || query === "all" || query === "?";

  // Setup where condition
  const whereCondition = isEmptyQuery
    ? {} // No filter, return all
    : { title: { [Op.like]: `%${query}%` } };

  try {
    const blog = await Blog.findAndCountAll({
      where: whereCondition,
      offset: (page - 1) * limit,
      limit,
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({
      currentPage: page,
      totalPages: Math.ceil(blog.count / limit),
      totalResults: blog.count,
      results: blog.rows,
    });
  } catch (error) {
    console.error("Pagination blog error:", error);
    return res.status(500).json({
      message: "Error on pagination blog controller",
      error: error.message,
    });
  }
};

// exports.blogByPaginationAndSearch = async (req, res) => {
//   let { query = "all", page, limit } = req.query;
//   console.log("thsi is query", query);

//   //is used to convert the page and limit query parameters from strings to numbers.

//   page = parseInt(page);
//   limit = parseInt(limit);

//   console.log(page, limit);
//   try {
//     // Find blogs + total count for pagination
//     const blog = await Blog.findAndCountAll({
//       where: {
//         title: { [Op.like]: `%${query}%` },
//       },
//       offset: (page - 1) * limit,
//       limit: limit,
//       order: [["createdAt", "DESC"]],
//     });

//     return res.status(200).json({
//       currentPage: page,
//       totalPages: Math.ceil(blog.count / limit),
//       totalResults: blog.count,
//       results: blog.rows,
//     });
//   } catch (error) {
//     console.log(error);
//     return res.status(500).json({
//       message: "Error on pagination blog controller",
//       error: error.message,
//     });
//   }
// };

// exports.blogByPaginationAndSearch = async (req, res) => {
//   let { query = "all", page, limit } = req.query;
//   console.log("This is query:", query);

//   page = parseInt(page) || 1;
//   limit = parseInt(limit) || 10;

//   console.log("Page & limit:", page, limit);

//   try {
//     const whereCondition = query === "all"
//       ? {}
//       : { title: { [Op.like]: `%${query}%` } };

//     const blog = await Blog.findAndCountAll({
//       where: whereCondition,
//       offset: (page - 1) * limit,
//       limit: limit,
//       order: [["createdAt", "DESC"]],
//     });

//     return res.status(200).json({
//       currentPage: page,
//       totalPages: Math.ceil(blog.count / limit),
//       totalResults: blog.count,
//       results: blog.rows,
//     });
//   } catch (error) {
//     console.error("Pagination blog error:", error);
//     return res.status(500).json({
//       message: "Error on pagination blog controller",
//       error: error.message,
//     });
//   }
// };

// exports.blogByPaginationAndSearch = async (req, res) => {
//   let { query = "all", page, limit } = req.query;

//   query = query.replace(/^"|"$/g, ""); // Remove surrounding quotes
//   query = query.trim();

//   page = parseInt(page) || 1;
//   limit = parseInt(limit) || 10;

//   try {
//     const whereCondition = query === "all"
//       ? {}
//       : { title: query };

//     const blog = await Blog.findAndCountAll({
//       where: whereCondition,
//       offset: (page - 1) * limit,
//       limit,
//       order: [["createdAt", "DESC"]],
//     });

//     return res.status(200).json({
//       currentPage: page,
//       totalPages: Math.ceil(blog.count / limit),
//       totalResults: blog.count,
//       results: blog.rows,
//     });
//   } catch (error) {
//     console.error(error);
//     return res.status(500).json({
//       message: "Error on pagination blog controller",
//       error: error.message,
//     });
//   }
// };

exports.blogByPaginationAndSearch = async (req, res) => {
  let { query = "all", page, limit } = req.query;

  // Remove quotes and trim
  query = query.replace(/^"|"$/g, "").trim();

  // Parse page & limit
  page = parseInt(page) || 1;
  limit = parseInt(limit) || 10;

  // Check for empty or invalid queries
  const isEmptyQuery = !query || query === "all" || query === "?";

  // Setup where condition
  const whereCondition = isEmptyQuery
    ? {} // No filter, return all
    : { title: { [Op.like]: `%${query}%` } };

  try {
    const blog = await Blog.findAndCountAll({
      where: whereCondition,
      offset: (page - 1) * limit,
      limit,
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({
      currentPage: page,
      totalPages: Math.ceil(blog.count / limit),
      totalResults: blog.count,
      results: blog.rows,
    });
  } catch (error) {
    console.error("Pagination blog error:", error);
    return res.status(500).json({
      message: "Error on pagination blog controller",
      error: error.message,
    });
  }
};
