"use strict";

/** @type {import('sequelize-cli').Migration} */
const bcrypt = require("bcrypt");

module.exports = {
  async up(queryInterface, Sequelize) {
    const saltRounds = 10;
    const hashPassword = await bcrypt.hash("admin", saltRounds);

    await queryInterface.bulkInsert(
      "Users",
      [
        {
          name: "admin",
          email: "test.encoremedia@gmail.com",
          password: hashPassword,
          role: "admin",
        },
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  },
};
