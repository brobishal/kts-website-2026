const Student = require("../models/student");
const nodemailer = require("nodemailer");

exports.createStudent = async (req, res) => {
  try {
    const { name, email, phone, courseName, address } = req.body;

    // if (!name || !email || !phone || !courseName || !address) {
    //   return res.status(400).json({
    //     message: "Please provide all fields",
    //   });
    // }

    await Student.create({
      name,
      email,
      phone,
      courseName,
      address,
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
  subject: "🎓 New Student Registration - KTS Nepal",
  html: `
    <div style="max-width:600px;margin:auto;border:1px solid #ddd;border-radius:8px;padding:24px;font-family:Arial,sans-serif;background:#f9f9f9;">
      <h2 style="font-size:24px;color:#2b3990;margin-bottom:16px;">New Student Registration</h2>
      <p style="font-size:16px;color:#333;margin-bottom:20px;">
        A new student has registered for a course at KTS Nepal. Here are the details:
      </p>
      <table style="width:100%;font-size:16px;color:#555;line-height:1.6;">
        <tr>
          <td style="padding:8px 0;font-weight:bold;color:#2b3990;">Full Name:</td>
          <td>${name}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;font-weight:bold;color:#2b3990;">Email:</td>
          <td>${email}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;font-weight:bold;color:#2b3990;">Phone:</td>
          <td>${phone}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;font-weight:bold;color:#2b3990;">Address:</td>
          <td>${address}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;font-weight:bold;color:#2b3990;">Course:</td>
          <td>${courseName}</td>
        </tr>
      </table>
      <p style="margin-top:24px;font-size:14px;color:#999;">This is an automated message from the KTS Nepal registration system.</p>
    </div>
  `,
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
      message: "You have successfully registered",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on create student controller",
      error: error.message,
    });
  }
};

exports.getAllStudent = async (req, res) => {
  try {
    const student = await Student.findAll();
    if (!student) {
      return res.status(404).json({
        message: "No students found",
      });
    }

    return res.status(200).json({
      message: "Students fetched successfully",
      student: student,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on get all students controller",
      error: error.message,
    });
  }
};

exports.studentByPagination = async (req, res) => {
  let { page, limit } = req.query;

  page = parseInt(page);
  limit = parseInt(limit);
  try {
    const student = await Student.findAndCountAll({
      offset: (page - 1) * limit,
      limit: limit,
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({
      currentPage: page,
      totalPages: Math.ceil(student.count / limit),
      totalResults: student.count,
      results: student.rows,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on pagiantion student controller",
    });
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    await Student.destroy({
      where: {
        id: id,
      },
    });

    return res.status(200).json({
      message: "Student deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on delete student controller",
      error: error.message,
    });
  }
};

exports.getSingleStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Student.findOne({
      where: {
        id: id,
      },
    });

    return res.status(200).json({
      student: student,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error on get single student controller",
      error: error.message,
    });
  }
};
