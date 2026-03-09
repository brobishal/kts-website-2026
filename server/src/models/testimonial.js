const sequelize = require("../config/database");
const { DataTypes } = require("sequelize");

const Testimonial = sequelize.define(
  "Testimonial",
  {
    videoImbedLink: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "testimonials",
    timestamps: true,
  }
);

module.exports = Testimonial;
