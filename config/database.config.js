const { Sequelize } = require("sequelize");

const centralDB = new Sequelize("school_db", "postgres", "Sravan", {
  host: "localhost",
  dialect: "postgres",
  logging: false,
});

module.exports = { centralDB };