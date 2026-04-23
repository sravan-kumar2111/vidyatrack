const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  return sequelize.define("Student", {

    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    // 🔹 Name
    first_name: {
      type: DataTypes.STRING,
      allowNull: false
    },

    last_name: {
      type: DataTypes.STRING
    },

    // 🔹 Personal Info
    gender: {
      type: DataTypes.ENUM("Male", "Female", "Other")
    },

    date_of_birth: {
      type: DataTypes.DATEONLY
    },

    blood_group: {
      type: DataTypes.ENUM(
        "A+","A-","B+","B-","AB+","AB-","O+","O-"
      )
    },

    // 🔹 Contact
    address: {
      type: DataTypes.TEXT
    },

    // 🔹 Photo
    photo: {
      type: DataTypes.STRING // store image URL or file path
    },

    // 🔹 Academic Info
    section: {
      type: DataTypes.STRING
    },

    roll_number: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false
    },

    admission_number: {
      type: DataTypes.STRING,
      unique: true
    },

    admission_date: {
      type: DataTypes.DATEONLY
    },

    // 🔹 Status
    status: {
      type: DataTypes.ENUM("inactive", "active"),
      defaultValue: "active"
    },

    // 🔹 Multi-tenant support
    school_code: {
      type: DataTypes.STRING,
      allowNull: false
    }

  }, {
    tableName: "students",
    timestamps: true
  });
};