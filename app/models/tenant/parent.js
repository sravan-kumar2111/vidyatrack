const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  return sequelize.define("Parent", {

    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    // 🔹 Parent Basic Info
    parent_name: {
      type: DataTypes.STRING,
      allowNull: false
    },

    relation: {
      type: DataTypes.STRING // Father, Mother, Guardian
    },

    occupation: {
      type: DataTypes.STRING
    },

    // 🔹 Contact Info
    email: {
      type: DataTypes.STRING,
      validate: {
        isEmail: true
      }
    },

    phone: {
      type: DataTypes.STRING,
      allowNull: false
    },

    whatsapp_number: {
      type: DataTypes.STRING
    },

    address: {
      type: DataTypes.TEXT
    },

    // 🔹 Student Mapping
    student_admission_number: {
      type: DataTypes.STRING,
      allowNull: false
    },

    // 🔹 Multi-tenant support
    school_code: {
      type: DataTypes.STRING,
      allowNull: false
    },

    // 🔹 OTP fields
    otp: {
      type: DataTypes.STRING,
      allowNull: true
    },

    otp_expiry: {
      type: DataTypes.DATE,
      allowNull: true
    },

    // 🔹 Status
    status: {
      type: DataTypes.ENUM("inactive", "active"),
      defaultValue: "active"
    }

  }, {
    tableName: "parents",
    timestamps: true
  });
};