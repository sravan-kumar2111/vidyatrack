const { centralDB } = require("../../config/database.config");
const Sequelize = require("sequelize");

const db = {};

// ✅ Attach Sequelize instance
db.Sequelize = Sequelize;
db.sequelize = centralDB;

// =======================
// ✅ LOAD ALL MODELS
// =======================

db.Role = require("./Role")(centralDB, Sequelize);
db.Permission = require("./Permission")(centralDB, Sequelize);
db.RolePermission = require("./RolePermission")(centralDB, Sequelize);

// =======================
// ✅ APPLY ASSOCIATIONS
// =======================

Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

// =======================
// ✅ EXPORT DB
// =======================

module.exports = db;