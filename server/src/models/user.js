// const { sequelize } = require("../config/database");
const sequelize = require("../config/database");
const { DataTypes } = require("sequelize");
const User = sequelize.define(
  "User",
  {
    name: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM("admin", "user"),
      defaultValue: "admin",
    },
  },
  {
    tableName: "users",
    timestamps: true,
  }
);

module.exports = User;