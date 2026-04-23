module.exports = (sequelize, DataTypes) => {
  return sequelize.define("MarketingAttendance", {

    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    // 🔹 Representative Info
    representative_name: {
      type: DataTypes.STRING,
      allowNull: false
    },

    // 🔹 Attendance Date
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },

    // 🔹 Status
    status: {
      type: DataTypes.ENUM("present", "absent", "half_day"),
      allowNull: false
    },

    // 🔹 Notes
    notes: {
      type: DataTypes.TEXT
    },

    // 🔹 Status Tracking
    record_status: {
      type: DataTypes.ENUM("active", "inactive"),
      defaultValue: "active"
    }

  }, {
    tableName: "marketing_attendances",
    timestamps: true
  });
};
