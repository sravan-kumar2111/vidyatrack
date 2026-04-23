import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const createTenantDB = async (dbName) => {
  const sequelize = new Sequelize(
    "postgres",
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
      host: process.env.DB_HOST,
      dialect: "postgres",
      logging: false,
    }
  );

  await sequelize.query(`CREATE DATABASE "${dbName}"`);
};

export default createTenantDB;