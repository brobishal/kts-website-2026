const Picture = require("../models/picture");

exports.createPicture = async (req, res) => {
  try {
    const image = req.file ? req.file.path : null;
    const { imageAlt } = req.body;

    const picture = await Picture.create({
      image: image,
      imageAlt: imageAlt,
    });

    return res.status(201).json({
      message: "Picture created successfully",
      picture: picture,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on create picture controller",
      error: error.message,
    });
  }
};

exports.getAllPicture = async (req, res) => {
  try {
    const pictures = await Picture.findAll();
    if (!pictures) {
      return res.status(404).json({
        message: "No pictures found",
      });
    }

    return res.status(200).json({
      message: "Pictures fetched successfully",
      pictures: pictures,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on get all picture controller",
      error: error.message,
    });
  }
};

exports.deletePicture = async (req, res) => {
  try {
    const { id } = req.params;

    await Picture.destroy({
      where: {
        id: id,
      },
    });

    return res.status(200).json({
      message: "Picture deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on delete picture controller",
      error: error.message,
    });
  }
};

exports.updatePicture = async (req, res) => {
  try {
    const { id } = req.params;
    const image = req.file ? req.file.path : null;
    const { imageAlt } = req.body;

    const picture = await Picture.findOne({
      where: {
        id: id,
      },
    });

    picture.image = image || picture.image;
    picture.imageAlt = imageAlt || picture.imageAlt;
    await picture.save();

    return res.status(200).json({ message: "Picture successfully udpated" });
  } catch (error) {
    return res.status(500).json({
      message: "Error on update picture controller",
      error: error.message,
    });
  }
};

exports.getSinglePictureById = async (req, res) => {
  const { id } = req.params;

  try {
    const picture = await Picture.findOne({
      where: {
        id: id,
      },
    });
    return res.status(200).json({
      picture: picture,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on get single picture controller",
      error: error.message,
    });
  }
};

exports.pictureByPagination = async (req, res) => {
  let { page, limit } = req.query;

  page = parseInt(page);
  limit = parseInt(limit);
  try {
    const picture = await Picture.findAndCountAll({
      offset: (page - 1) * limit,
      limit: limit,
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({
      currentPage: page,
      totalPages: Math.ceil(picture.count / limit),
      totalResults: picture.count,
      results: picture.rows,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on pagiantion picture controller",
    });
  }
};
