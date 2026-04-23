const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  return sequelize.define("Period", {

    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    // 🔹 Period Name
    period_name: {
      type: DataTypes.STRING,
      allowNull: false // e.g., Period 1, Lunch Break
    },

    // 🔹 Period Number / Order
    period_order: {
      type: DataTypes.INTEGER,
      allowNull: false // 1,2,3...
    },

    // 🔹 Total Periods in a Day
    no_of_periods: {
      type: DataTypes.INTEGER,
      allowNull: false
    },

    // 🔹 Duration (in minutes)
    period_duration: {
      type: DataTypes.INTEGER, // e.g., 45 (minutes)
      allowNull: false
    },

    // 🔹 Time
    start_time: {
      type: DataTypes.TIME,
      allowNull: false
    },

    end_time: {
      type: DataTypes.TIME,
      allowNull: false
    },

    // 🔹 Type
    period_type: {
      type: DataTypes.ENUM("class", "break", "lunch"),
      defaultValue: "class"
    },

    // 🔹 Optional Class Mapping
    class_name: {
      type: DataTypes.STRING
    },

    // 🔹 Status
    status: {
      type: DataTypes.ENUM("active", "inactive"),
      defaultValue: "active"
    },

    // 🔹 Multi-tenant support
    school_code: {
      type: DataTypes.STRING,
      allowNull: true
    }

  }, {
    tableName: "periods",
    timestamps: true,

    // 🔥 Validation
    validate: {
      isValidTime() {
        if (this.start_time >= this.end_time) {
          throw new Error("Start time must be before end time");
        }
      }
    }
  });
};