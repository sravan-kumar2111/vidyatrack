module.exports = (sequelize, DataTypes) => {
  return sequelize.define("Class", {

    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    // 🔹 Class Name (e.g., 1st, 2nd, 10th)
    class_name: {
      type: DataTypes.STRING,
      allowNull: false
    },

    // 🔹 Section (optional)
    section: {
      type: DataTypes.STRING // A, B, C
    },

    // 🔹 Academic Year Link
    academic_year: {
      type: DataTypes.STRING // e.g., 2025-2026
    },

    // 🔹 Class Teacher
    class_teacher: {
      type: DataTypes.STRING
    },

    // 🔹 Capacity
    capacity: {
      type: DataTypes.INTEGER
    },

    // 🔹 Description
    description: {
      type: DataTypes.TEXT
    },

    // 🔹 Status
    status: {
      type: DataTypes.ENUM("active", "inactive"),
      defaultValue: "active"
    }

  }, {
    tableName: "classes",
    timestamps: true
  });
};