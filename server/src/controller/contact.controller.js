const Contact = require("../models/contact");
const nodemailer = require("nodemailer");

exports.createContact = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        message: "Please provide all fields",
      });
    }

    await Contact.create({
      name,
      email,
      subject,
      message,
    });

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_ADDRESS,
        pass: process.env.APP_PASSWORD,
      },
    });

    const adminMessage = {
      from: email,
      to: process.env.EMAIL_ADDRESS,
      subject: subject,
      message: message,
    };

    transporter.sendMail(adminMessage, (error, info) => {
      if (error) {
        return res.status(500).json({
          message: "Internal server error",
          error: error.message,
        });
      }
    });

    return res.status(201).json({
      message: "Contact created successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on create contact controller",
      error: error.message,
    });
  }
};

exports.getAllContact = async (req, res) => {
  try {
    const contact = await Contact.findAll();
    return res.status(200).json(contact);
  } catch (error) {
    return res.status(500).json({
      message: "Error on get all contact controller",
    });
  }
};

exports.deleteContact = async (req, res) => {
  try {
    const { id } = req.params;
    await Contact.destroy({
      where: {
        id: id,
      },
    });

    return res.status(200).json({
      message: "Contact deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on delete contact controller",
      error: error.message,
    });
  }
};

exports.getSingleContactById = async (req, res) => {
  const { id } = req.params;

  try {
    const blog = await Contact.findOne({
      where: {
        id: id,
      },
    });
    return res.status(200).json({
      contact: contact,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on get single contact controller",
      error: error.message,
    });
  }
};

exports.contactByPagination = async (req, res) => {
  let { page, limit } = req.query;

  page = parseInt(page);
  limit = parseInt(limit);

  try {
    const contact = await Contact.findAndCountAll({
      offset: (page - 1) * limit,
      limit: limit,
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({
      currentPage: page,
      totalPages: Math.ceil(contact.count / limit),
      totalResults: contact.count,
      results: contact.rows,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on pagiantion contact controller",
    });
  }
};
