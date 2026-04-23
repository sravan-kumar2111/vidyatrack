module.exports = (sequelize, DataTypes) => {
  return sequelize.define("Ledger", {

    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    // 🔹 Category
    category: {
      type: DataTypes.STRING,
      allowNull: false
      // e.g., Salary, Transport, Maintenance
    },

    // 🔹 Description
    description: {
      type: DataTypes.TEXT
    },

    // 🔹 Amount
    amount: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false
    },

    // 🔹 Date
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },

    // 🔹 Reference Number
    reference_number: {
      type: DataTypes.STRING
    },

    // 🔹 Bill Upload (file path / URL)
    bill_upload: {
      type: DataTypes.STRING
    },

    // 🔹 Payment Mode
    paid_via: {
      type: DataTypes.ENUM("upi", "cash", "banking"),
      allowNull: false
    },

    // 🔹 Notes
    notes: {
      type: DataTypes.TEXT
    },

    // 🔹 Entry Type (Income / Expense)
    entry_type: {
      type: DataTypes.ENUM("credit", "debit"),
      allowNull: false
    },

    // 🔹 Status
    status: {
      type: DataTypes.ENUM("active", "inactive"),
      defaultValue: "active"
    }

  }, {
    tableName: "ledgers",
    timestamps: true
  });
};