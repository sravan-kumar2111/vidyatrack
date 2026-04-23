module.exports = (sequelize, DataTypes) => {
  return sequelize.define("AccountReport", {

    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    // 🔹 Report Date
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },

    // 🔹 Class Filters (multiple classes)
    class_filters: {
      type: DataTypes.JSON
      // e.g., ["10th A", "9th B"]
    },

    // 🔹 Minimum Overdue Amount
    minimum_overdue: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0
    },

    // 🔹 Columns to include in report
    include_columns: {
      type: DataTypes.JSON
      // e.g., ["student_name", "fee_due", "paid_amount"]
    },

    // 🔹 Report Format
    format: {
      type: DataTypes.ENUM("pdf", "excel"),
      allowNull: false
    },

    // 🔹 Send To (who receives report)
    send_to: {
      type: DataTypes.ENUM("mail", "principal"),
      allowNull: false
    }

  }, {
    tableName: "account_reports",
    timestamps: true
  });
};