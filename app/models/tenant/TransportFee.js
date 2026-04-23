module.exports = (sequelize, DataTypes) => {
  return sequelize.define("TransportFee", {

    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    // 🔹 Slab Name
    slab_name: {
      type: DataTypes.STRING,
      allowNull: false
      // e.g., 0-5 KM, 5-10 KM
    },

    // 🔹 Distance Range
    from_km: {
      type: DataTypes.FLOAT,
      allowNull: false
    },

    to_km: {
      type: DataTypes.FLOAT,
      allowNull: false
    },

    // 🔹 Fees
    monthly_fee: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },

    yearly_fee: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },

    // 🔹 Status
    status: {
      type: DataTypes.ENUM("active", "inactive"),
      defaultValue: "active"
    }

  }, {
    tableName: "transport_fees",
    timestamps: true,

    // 🔥 Validation
    validate: {
      isValidRange() {
        if (this.from_km >= this.to_km) {
          throw new Error("from_km must be less than to_km");
        }
      }
    }
  });
};