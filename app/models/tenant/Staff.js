
const { DataTypes } = require("sequelize"); // ✅ THIS LINE IS REQUIRED

module.exports = (sequelize) => {
  return sequelize.define("Staff", {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    name: DataTypes.STRING,

    email: {
      type: DataTypes.STRING,
      allowNull: true
    },

    phone: {
      type: DataTypes.STRING,
      allowNull: false
    },
        // 🔹 Professional Info
    qualification: {
      type: DataTypes.STRING,
    },

    department: {
      type: DataTypes.STRING,
    },

    designation: {
      type: DataTypes.STRING,
    },

    monthly_salary: {
      type: DataTypes.FLOAT,
    },

    // 🔹 Dates
    date_of_birth: {
      type: DataTypes.DATEONLY,
    },

    date_of_join: {
      type: DataTypes.DATEONLY,
    },

    // ✅ OTP fields
    otp: {
      type: DataTypes.STRING,
      allowNull: true
    },

    otp_expiry: {
      type: DataTypes.DATE,
      allowNull: true
    },

    // ✅ status tracking
    status: {
      type: DataTypes.ENUM("inactive", "pending", "active"),
      defaultValue: "inactive"
    },

    // ✅ verification
    is_verified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },

    // ✅ login tracking
    is_logged_in: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },

    role: {
      type: DataTypes.STRING,
      defaultValue: "Staff"
    },
      school_code: {
        type: DataTypes.STRING,
        allowNull: false,
      }

  }, {
    timestamps: true
  });
};
