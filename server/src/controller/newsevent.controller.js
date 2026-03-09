const NewsEvent = require("../models/newsEvent");
const slugify = require("slugify");

exports.createNewsEvent = async (req, res) => {
  const image = req.file ? req.file.path : null;

  try {
    const { title, url, imageAlt } = req.body;

    if (!title || !url) {
      return res.status(400).json({
        message: "Please provide all fields",
      });
    }

    await NewsEvent.create({
      title,

      url: slugify(url, {
        replacement: "-", // replace spaces with replacement character, defaults to `-`
        lower: true, // convert to lower case, defaults to `false`
        trim: true, // trim leading and trailing replacement chars, defaults to `true`
      }),
      image: image,
      imageAlt,
    });

    return res.status(201).json({
      message: "News Event created successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on create blog controller",
      error: error.message,
    });
  }
};

exports.getAllNewsEvent = async (req, res) => {
  let { page, limit } = req.query;

  page = parseInt(page);
  limit = parseInt(limit);

  try {
    const newsEvents = await NewsEvent.findAndCountAll({
      offset: (page - 1) * limit,
      limit: limit,
      order: [["createdAt", "DESC"]],
    });

    if (!newsEvents) {
      return res.status(404).json({
        message: "No newsEvents found",
      });
    }

    return res.status(200).json({
    currentPage:page,
      totalPages: Math.ceil(newsEvents.count / limit),
       totalResults: newsEvents.count,
      results: newsEvents.rows,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on all news events controller",
      error: error.message,
    });
  }
};

exports.getSingleNewsAndEventById = async (req, res) => {
  const { id } = req.params;
  try {
    const newsEvent = await NewsEvent.findOne({
      where: {
        id: id,
      },
    });

    return res.status(200).json({
      newsEvent: newsEvent,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on get single news and event controller",
      error: error.message,
    });
  }
};

// exports.getSingleNewsByUrl = async (req, res) => {
//   const { url } = req.params;

//   try {
//     const newsEvent = await NewsEvent.findOne({
//       where: {
//         url: url,
//       },
//     });

//     return res.status(200).json({
//       newsEvent: newsEvent,
//     });
//   } catch (error) {
//     return res.status(500).json({
//       message: "Error on get single news event controller",
//       error: error.message,
//     });
//   }
// };

exports.deleteNews = async (req, res) => {
  try {
    const { id } = req.params;
    await NewsEvent.destroy({
      where: {
        id: id,
      },
    });

    return res.status(200).json({
      message: "News event deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on delete news controller",
      error: error.message,
    });
  }
};

exports.updateNewsEvent = async (req, res) => {
  const image = req.file ? req.file.path : null;

  try {
    const { id } = req.params;
    const { title, url, imageAlt } = req.body;

    const newsEvent = await NewsEvent.findOne({
      where: {
        id: id,
      },
    });

    newsEvent.title = title || newsEvent.title;
    newsEvent.url = url || newsEvent.url;
    newsEvent.image = image || newsEvent.image;
    newsEvent.imageAlt = imageAlt || newsEvent.imageAlt;
    await newsEvent.save();

    return res.status(200).json({
      message: "News Event updated successfully",
      newsEvent: newsEvent,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on update news event controller",
      error: error.message,
    });
  }
};
