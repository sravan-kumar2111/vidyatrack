module.exports = (sequelize, DataTypes) => {
  return sequelize.define("Report", {

    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    // 🔹 Report Info
    report_type: {
      type: DataTypes.STRING,
      allowNull: false
    },

    period: {
      type: DataTypes.STRING // e.g., daily, weekly, monthly, custom
    },

    // 🔹 Date Range
    from_date: {
      type: DataTypes.DATEONLY
    },

    to_date: {
      type: DataTypes.DATEONLY
    },

    // 🔹 File Info
    school_files: {
      type: DataTypes.STRING // store file URL or path
    },

    // 🔹 Format
    format: {
      type: DataTypes.ENUM("pdf", "word"),
      allowNull: false
    },

    // 🔹 Optional: Status
    status: {
      type: DataTypes.ENUM("generated", "pending", "failed"),
      defaultValue: "pending"
    }

  }, {
    tableName: "reports",
    timestamps: true
  });
};