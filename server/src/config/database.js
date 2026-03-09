const dotenv = require("dotenv");
const Sequelize = require("sequelize");
dotenv.config();

//
//
//
//
//

// create a new sequelize instance using environment variables
const sequelize = new Sequelize(
  process.env.DATABASE,
  "root",
  process.env.PASSWORD,
  {
    host: process.env.HOST,
    dialect: process.env.DIALECT,
    dialectOptions: {
      // Additional options can be added here if needed
      charset: "utf8mb4",
      // collate: "utf8mb4_unicode_ci",
    },
    define: {
      charset: "utf8mb4",
      collate: "utf8mb4_unicode_ci",
    },
    logging: false, // Optional: To disable SQL logging
  }
);

(async () => {
  try {
    await sequelize.authenticate();
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
})();

module.exports = sequelize;
