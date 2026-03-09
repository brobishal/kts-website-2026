const sequelize = require("../config/database");
const { DataTypes } = require("sequelize");
const NewsEvent = sequelize.define(
  "NewsEvent",
  {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    url: {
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
    author: {
      type: DataTypes.STRING,
      defaultValue: "admin",
    },
  },
  {
    tableName: "newsevents",
    timestamps: true,
  }
);

module.exports = NewsEvent;
