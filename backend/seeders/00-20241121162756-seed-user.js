"use strict";

const bcrypt = require("bcryptjs");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    const hashedPassword1 = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);

    await queryInterface.bulkInsert("users", [
      {
        name: process.env.ADMIN_USER_NAME,
        surname: process.env.ADMIN_USER_SURNAME,
        password: hashedPassword1,
        username: process.env.ADMIN_EMAIL,
        avatar: null,
        role: "ADMIN",
        uniqueString: process.env.ADMIN_UNIQUE_STRING,
        isVerified: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Test",
        surname: "Teacher",
        username: "testteacher1@example.com",
        password: hashedPassword1,
        avatar: null,
        role: "TEACHER",
        uniqueString: "testteacheruser-unique-string-45647567566",
        isVerified: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Test",
        surname: "Teacher",
        username: "testteacher2@example.com",
        password: hashedPassword1,
        avatar: null,
        role: "TEACHER",
        uniqueString: "testteacheruser-unique-string-45647567567",
        isVerified: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Test",
        surname: "Teacher",
        username: "testteacher3@example.com",
        password: hashedPassword1,
        avatar: null,
        role: "TEACHER",
        uniqueString: "testteacheruser-unique-string-45647567568",
        isVerified: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Test",
        surname: "Teacher",
        username: "testteacher4@example.com",
        password: hashedPassword1,
        avatar: null,
        role: "TEACHER",
        uniqueString: "testteacheruser-unique-string-45647567569",
        isVerified: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Test",
        surname: "Unverified",
        username: "testteacherunverified@example.com",
        password: hashedPassword1,
        avatar: null,
        role: "TEACHER",
        uniqueString: "testteacheruser-unique-string-45647567570",
        isVerified: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Test",
        surname: "Manager",
        username: "testmanager@example.com",
        password: hashedPassword1,
        avatar: null,
        role: "MANAGER",
        uniqueString: "testmanageruser-unique-string-45647567571",
        isVerified: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("users", null, {});
  },
};



