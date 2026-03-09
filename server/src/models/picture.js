const sequelize = require("../config/database");
const { DataTypes } = require("sequelize");

const Picture = sequelize.define(
  "Picture",
  {
    image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    imageAlt:{
      type: DataTypes.STRING,
      allowNull: true,
    }
  },
  {
    tableName: "pictures",
    timestamps: true,
  }
);

module.exports = Picture;
