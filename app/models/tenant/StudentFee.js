module.exports = (sequelize, DataTypes) => {
  return sequelize.define("StudentFee", {

    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    // 🔹 Student Info
    student_name: {
      type: DataTypes.STRING,
      allowNull: false
    },

    // 🔹 Concession Type
    concession_type: {
      type: DataTypes.STRING
      // e.g., Scholarship, Sibling Discount
    },

    // 🔹 Amount Type
    amount_type: {
      type: DataTypes.ENUM("fixed", "percentage"),
      allowNull: false
    },

    // 🔹 Amount / Percentage Value
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },

    // 🔹 Apply On (which fee component)
    application_on: {
      type: DataTypes.STRING
      // e.g., Tuition Fee, Transport Fee
    },

    // 🔹 Reason
    reason: {
      type: DataTypes.TEXT
    },

    // 🔹 Effective Dates
    effective_from: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },

    effective_until: {
      type: DataTypes.DATEONLY
    },

    // 🔹 Status
    status: {
      type: DataTypes.ENUM("active", "inactive"),
      defaultValue: "active"
    }

  }, {
    tableName: "student_fees",
    timestamps: true,

   
  });
};
