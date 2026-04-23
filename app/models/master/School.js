// const { DataTypes } = require("sequelize");
// const { centralDB } = require("../../../config/database.config");

// const School = centralDB.define("School", {
//   id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
//   school_name: DataTypes.STRING,
//   email: DataTypes.STRING,
//   phone: DataTypes.STRING,
//   db_name: DataTypes.STRING,
// });

// module.exports = School; 

// const { DataTypes } = require("sequelize");
// const { centralDB } = require("../../../config/database.config");

// const School = centralDB.define("School", {
//   id: {
//     type: DataTypes.UUID,
//     defaultValue: DataTypes.UUIDV4,
//     primaryKey: true,
//   },

//   school_name: {
//     type: DataTypes.STRING,
//     allowNull: false,
//   },

//   email: {
//     type: DataTypes.STRING,
//   },

//   phone: {
//     type: DataTypes.STRING,
//   },

//   city: {
//     type: DataTypes.STRING,
//   },

//   state: {
//     type: DataTypes.STRING,
//   },

//   pincode: {
//     type: DataTypes.STRING,
//   },

//   board: {
//     type: DataTypes.STRING,
//   },

//   address: {
//     type: DataTypes.STRING,
//   },

//   whatbusiness: {
//     type: DataTypes.STRING,
//   },

//   name: {
//     type: DataTypes.STRING,
//   },

//   image: {
//     type: DataTypes.STRING,
//   },

//   website: {
//     type: DataTypes.STRING,
//   },

//   logo: {
//     type: DataTypes.STRING,
//   },

//   // 🔥 IMPORTANT FIELDS
//   db_name: {
//     type: DataTypes.STRING,
//     unique: true,
//   },

//   school_code: {
//     type: DataTypes.STRING,
//     unique: true,
//     allowNull: false,
//   },

// }, {
//   tableName: "schools",       // ✅ must match DB
//   freezeTableName: true,      // ✅ prevents "Schools"
//   timestamps: true,
// });

// module.exports = School;


// const { DataTypes } = require("sequelize");

// module.exports = (sequelize) => {
//   return sequelize.define("School", {
//     id: {
//       type: DataTypes.UUID,
//       defaultValue: DataTypes.UUIDV4,
//       primaryKey: true,
//     },

//     school_name: DataTypes.STRING,
//     email: DataTypes.STRING,
//     phone: DataTypes.STRING,
//     city: DataTypes.STRING,
//     state: DataTypes.STRING,
//     pincode: DataTypes.STRING,
//     board: DataTypes.STRING,
//     address: DataTypes.STRING,
//     whatbusiness: DataTypes.STRING,
//     name: DataTypes.STRING,
//     image: DataTypes.STRING,
//     website: DataTypes.STRING,
//     logo: DataTypes.STRING,

//     db_name: {
//       type: DataTypes.STRING,
//       unique: true,
//     },

//     school_code: {
//       type: DataTypes.STRING,
//       unique: true,
//     },
//   }, {
//     tableName: "schools",
//     underscored: true,
//     timestamps: true,
//   });
// };


// app/models/master/School.js
const { DataTypes } = require("sequelize");
const { centralDB } = require("../../../config/database.config");

const School = centralDB.define("School", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },

  school_name: DataTypes.STRING,
  email: DataTypes.STRING,
  phone: DataTypes.STRING,
  city: DataTypes.STRING,
  state: DataTypes.STRING,
  pincode: DataTypes.STRING,
  board: DataTypes.STRING,
  address: DataTypes.STRING,
  whatbusiness: DataTypes.STRING,
  name: DataTypes.STRING,
  image: DataTypes.STRING,
  website: DataTypes.STRING,
  logo: DataTypes.STRING,

  db_name: {
    type: DataTypes.STRING,
    unique: true,
  },

  school_code: {
    type: DataTypes.STRING,
    unique: true,
  },

}, {
  tableName: "schools",
  underscored: true,
  timestamps: true,
});

module.exports = School;