const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");

const path = require("path");
const app = express();
const dotenv = require("dotenv");

dotenv.config();

const userRoutes = require("./src/routes/user.routes");
const blogRoutes = require("./src/routes/blog.routes");
const contactRoutes = require("./src/routes/contact.routes");
const courseRoutes = require("./src/routes/course.routes");
const studentRoutes = require("./src/routes/student.routes");
const testimoanialRoutes = require("./src/routes/testimonial.routes");
const pictureRoutes = require("./src/routes/picture.routes");
const newsEvent = require("./src/routes/newsevent.routes");
// Middleware
// JSON parser for incoming requests
app.use(express.json());
app.use(cookieParser());
app.use(bodyParser.json()); // for parsing application/json
app.use(bodyParser.urlencoded({ extended: true }));

app.use(
  cors({
    origin:
      process.env.NODE_ENV === "production" ? "" : "http://localhost:5173", // Replace with your frontend URL
    credentials: true,
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  })
);


app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/v1", userRoutes);
app.use("/api/v1", blogRoutes);
app.use("/api/v1", contactRoutes);
app.use("/api/v1", courseRoutes);
app.use("/api/v1", studentRoutes);
app.use("/api/v1", testimoanialRoutes);
app.use("/api/v1", pictureRoutes);
app.use("/api/v1", newsEvent);


// app.use("/api/v1", require("./src/routes/testimonial.routes"));
// app.use("/api/v1", require("./src/routes/picture.routes"));


module.exports = app;
