const { Sequelize } = require("sequelize");

const connections = {};

const createTenantDatabase = async (dbName) => {
  console.log("📦 createTenantDatabase received:", dbName);
  const masterSequelize = new Sequelize("school_db", "postgres", "Sravan", {
    host: "localhost",
    dialect: "postgres",
    logging: false,
  });
  await masterSequelize.query(`CREATE DATABASE "${dbName}"`);
  await masterSequelize.close();

  const sequelize = new Sequelize(dbName, "postgres", "Sravan", {
    host: "localhost",
    dialect: "postgres",
    logging: false,
  });
  await sequelize.authenticate();
  return sequelize;
};

const connectTenant = async (dbName) => {
  // 🔹 Reuse connection if exists
  if (connections[dbName]) {
    return connections[dbName];
  }

  const sequelize = new Sequelize(dbName, "postgres", "Sravan", {
    host: "localhost",
    dialect: "postgres",
    logging: false,
  });

  await sequelize.authenticate();

  connections[dbName] = sequelize;

  return sequelize;
};

module.exports = { connectTenant, createTenantDatabase };