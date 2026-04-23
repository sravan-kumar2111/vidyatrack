const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  return sequelize.define("AcademicConfig", {

    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    // 🔹 Academic Year Label (e.g., 2025-2026)
    year_label: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },

    // 🔹 Start Date
    start_date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },

    // 🔹 End Date
    end_date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },

    // 🔹 Active Year Flag
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },

    // 🔹 Multi-tenant support
    school_code: {
      type: DataTypes.STRING,
      allowNull: true
    }

  }, {
    tableName: "academic_configurations",
    timestamps: true
  });
};