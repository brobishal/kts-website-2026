const sequelize = require("../config/database");
const { DataTypes } = require("sequelize");

const Course = sequelize.define(
  "Course",
  {
    title: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    metaTitle: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    metaDescription: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    url: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    category: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
   imageAlt: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: "courses",
    timestamps: true,
  }
);

module.exports = Course;
