const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");

exports.userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        message: "Please provide email and password",
      });
    }

    const user = await User.findOne({
      where: {
        email: email,
      },
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    // const isMatch = password === user.password;
    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    // ✅ Set Cookie Correctly
    // res.cookie("token", toekn, {
    //   maxAge: 24 * 60 * 60 * 1000, // 1 day
    //   httpOnly: true, // ✅ Prevents JavaScript access
    //   secure: process.env.NODE_ENV === "production", // ✅ Must match `true` in production
    //   sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax", // ✅ Must match frontend
    //   path: "/", // ✅ Must match logout settings
    //   domain:
    //     process.env.NODE_ENV === "production"
    //       ? ".encoremedia.agency"
    //       : undefined, // ✅ Must match frontend
    // });

    res.cookie("token", token, {
      maxAge: 24 * 60 * 60 * 1000,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax",
      path: "/",
      domain:
        process.env.NODE_ENV === "production"
          ? "http://localhost:5173/"
          : undefined,
    });

    return res.status(200).json({
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      message: "Login Successful",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

exports.userLogout = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax",
      domain:
        process.env.NODE_ENV === "production"
          ? "http://localhost:5173/"
          : undefined,
    });

    return res.status(200).json({ message: "Logout Successful" });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({
        message: "Please provide a email",
      });
    }

    const user = await User.findOne({
      where: {
        email: email,
      },
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const resetPasswordToken = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_ADDRESS,
        pass: process.env.APP_PASSWORD,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_ADDRESS,
      to: email,
      subject: "Password Reset",
      text: `Hi, ${
        user.name
      },\n\n Please click on the following link to reset your password:\n\n ${
        process.env.NODE_ENV === "development"
          ? process.env.DEVELOPMENT_CLIENT_URL
          : process.env.RODUCTION_CLIENT_URL
      }/admin/reset-password/${user.id}/${resetPasswordToken}\n\nThank you!`,
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        return res.status(500).json({
          message: "Internal server error",
          error: error.message,
        });
      }
    });

    return res.status(200).json({ message: "Email sent successfully" });
  } catch (error) {
    return res.status(500).json({
      message: "Error on forgot password controller",
      error: error.message,
    });
  }
};

// reset password

//reset password
exports.resetPassword = async (req, res) => {
  try {
    const { id, token } = req.params;
    const { password, cpassword } = req.body;

    if (!id || !token) {
      return res.status(400).json({ error: "Invalid request parameters" });
    }

    if (password === cpassword) {
      const hashPassword = await bcrypt.hash(password, 10);

      jwt.verify(token, process.env.JWT_SECRET, async (err, decoded) => {
        console.log(decoded.id.id);
        if (err) {
          return res.status(401).json({ error: "Invalid or expired token" });
        }

        await User.update(
          {
            password: hashPassword,
          },
          {
            where: {
              id: decoded.id.id,
            },
          }
        );
      });
    } else {
      return res.json({ error: "Password does not matched" });
    }

    return res.status(200).json({ message: "Password reset successfully" });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ error: "Error on reset password controller" });
  }
};

// exports.userAuthorization = async (req, res) => {
//   try {
//     // get the token from cookies intead of auhtorization headers
//     const token = req.cookies.token;

//     if (!token)
//       return res.status(401).json({ error: "UnAuthorize : Token is missing" });

//     // verify token
//     const decoded = jwt.verify(
//       token,
//       process.env.JWT_SECRET,
//       // function (err, decoded) {
//       //
//       // }
//     );

//

//   } catch (error) {
//
//     if (error.name === "TokenExpiredError") {
//       return res.status(401).json({ error: "Token expired" });
//     }

//     if (error.name === "JsonWebTokenError") {
//       return res.status(401).json({ error: "Invalid token" });
//     }

//     return res.status(500).json({ error: "Error on user authorization" });
//   }
// };

exports.userAuthorization = async (req, res) => {
  try {
    // get the token from cookies instead of authorization headers
    const token = req.cookies.token;
    console.log(token);
    if (!token)
      return res.status(401).json({ error: "UnAuthorized: Token is missing" });

    // verify token

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role === "admin") {
      return res.status(200).json({ role: decoded.role });
    } else {
      return res.status(403).json({ message: "Forbidden" });
    }
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({ error: "Token expired" });
    }
    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({ error: "Invalid token" });
    }
    return res.status(500).json({ error: "Error on user authorization" });
  }
};

// exports.userAuthorization = async (req, res) => {
//   console.log("Cookies received:", req.cookies); // ✅ Check if token exists
//   const token = req.cookies.token;
//   if (!token) return res.status(401).json({ error: "Token is missing" });

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     console.log("Decoded token:", decoded); // ✅ Check the JWT payload
//     if (decoded.role === "admin") return res.status(200).json({ role: decoded.role });
//     else return res.status(403).json({ message: "Forbidden" });
//   } catch (error) {
//     console.log("JWT error:", error);
//     return res.status(401).json({ error: "Invalid token" });
//   }
// };
