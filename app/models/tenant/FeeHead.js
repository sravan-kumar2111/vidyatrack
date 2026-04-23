module.exports = (sequelize, DataTypes) => {
  return sequelize.define("FeeHead", {

    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    // 🔹 Fee Head Name
    feehead_name: {
      type: DataTypes.STRING,
      allowNull: false
      // e.g., Tuition Fee, Transport Fee
    },

    // 🔹 Code (unique)
    code: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },

    // 🔹 Description
    description: {
      type: DataTypes.TEXT
    },

    // 🔹 Mandatory for all students
    mandatory_for_all_students: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },

    // 🔹 Table Reference (optional usage)
    table: {
      type: DataTypes.STRING
      // e.g., student_fees, transport_fees
    },

    // 🔹 Billing Cycle
    billing_cycle: {
      type: DataTypes.ENUM(
        "monthly",
        "quarterly",
        "annually",
        "one_time"
      ),
      allowNull: false
    },

    // 🔹 Display Order (for UI sorting)
    display_order: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },

    // 🔹 Status
    status: {
      type: DataTypes.ENUM("active", "inactive"),
      defaultValue: "active"
    }

  }, {
    tableName: "fee_heads",
    timestamps: true
  });
};