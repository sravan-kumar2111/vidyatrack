module.exports = (sequelize, DataTypes) => {
  return sequelize.define("StaffSalary", {

    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    // 🔹 Staff Reference (Recommended)
    staff_id: {
      type: DataTypes.UUID,
      allowNull: false
    },

    // 🔹 Salary Components
    basic_salary: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },

    hra: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0
    },

    transport: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0
    },

    other_allowances: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0
    },

    // 🔹 Deductions
    pf_percentage: {
      type: DataTypes.DECIMAL(5, 2), // e.g., 12%
      defaultValue: 0
    },

    professional_tax: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0
    },

    tds: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0
    },

    // 🔹 Effective Date
    effective_from: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },

    // 🔹 Status
    status: {
      type: DataTypes.ENUM("active", "inactive"),
      defaultValue: "active"
    }

  }, {
    tableName: "staff_salaries",
    timestamps: true,

    // 🔥 Prevent dupl
    // icate salary records for same date
    indexes: [
      {
        unique: true,
        fields: ["staff_id", "effective_from"]
      }
    ]
  });
};