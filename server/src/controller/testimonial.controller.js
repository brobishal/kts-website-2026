const Testimonial = require("../models/testimonial");

exports.createTestimonial = async (req, res) => {
  // const video = req.file ? req.file.path : null;
  try {
    // if (!video) {
    //   return res.status(400).json({
    //     message: "Please provide all fields",
    //   });
    // }

    const { videoImbedLink } = req.body;

    const testimonial = await Testimonial.create({
      videoImbedLink,
    });

    return res.status(201).json({
      message: "Testimonial created successfully",
      testimonial: testimonial,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on create testimonial controller",
      error: error.message,
    });
  }
};

exports.getAllTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.findAll();
    if (!testimonial) {
      return res.status(404).json({
        message: "No testimonial found",
      });
    }

    return res.status(200).json({
      message: "Testimonial fetched successfully",
      testimonial: testimonial,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on get all testimonial controller",
      error: error.message,
    });
  }
};

exports.deleteTestimonial = async (req, res) => {
  try {
    const { id } = req.params;

    await Testimonial.destroy({ where: { id: id } });

    return res.status(200).json({
      message: "Testimonial deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on delete testimonial controller",
      error: error.message,
    });
  }
};

exports.getSingleTestimonialById = async (req, res) => {
  try {
    const { id } = req.params;

    const testimonial = await Testimonial.findOne({
      where: {
        id: id,
      },
    });

    return res.status(200).json({
      message: "Testimonial fetched successfully",
      testimonial: testimonial,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on get single testimonial controller",
      error: error.message,
    });
  }
};

exports.updateTestimonial = async (req, res) => {
  try {
    const { id } = req.params;
    // const video = req.file ? req.file.path : null;
    const { videoImbedLink } = req.body;

    const testimoanial = await Testimonial.findOne({
      where: {
        id: id,
      },
    });

    testimoanial.videoImbedLink = videoImbedLink || testimoanial.videoImbedLink;

    await testimoanial.save();
    return res.status(200).json({
      message: "Testimonial updated successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on update testimonial controller",
      error: error.message,
    });
  }
};

exports.testimonialPagination = async (req, res) => {
  let { page, limit } = req.query;

  page = parseInt(page);
  limit = parseInt(limit);
  try {
    const testimonial = await Testimonial.findAndCountAll({
      offset: (page - 1) * limit,
      limit: limit,
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({
      currentPage: page,
      totalPages: Math.ceil(testimonial.count / limit),
      totalResults: testimonial.count,
      results: testimonial.rows,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on pagiantion testimoanial controller",
    });
  }
};
