module.exports = (sequelize, DataTypes) => {
  return sequelize.define("Billing", {

    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    // 🔹 School Info
    schoolname: {
      type: DataTypes.STRING,
      allowNull: false
    },

    // 🔹 Payment Info
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },

    paymentmethod: {
      type: DataTypes.ENUM("online", "bank", "cash", "cheque"),
      allowNull: false
    },

    date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },

    // 🔹 Description
    description: {
      type: DataTypes.TEXT
    },

    // 🔹 Status
    status: {
      type: DataTypes.ENUM("pending", "paid", "failed"),
      defaultValue: "paid"
    }

  }, {
    tableName: "billings",
    timestamps: true
  });
};
