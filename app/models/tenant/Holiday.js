const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  return sequelize.define("Holiday", {

    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    // 🔹 Holiday Name
    holiday_name: {
      type: DataTypes.STRING,
      allowNull: false
    },

    // 🔹 Date
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },

    // 🔹 Holiday Type
    holiday_type: {
      type: DataTypes.STRING
      // e.g., National, Festival, School Holiday
    },

    // 🔹 Repeat Annually
    repeat_annually: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },

    // 🔹 Notes
    note: {
      type: DataTypes.TEXT
    },

    // 🔹 Notify Teachers
    notify_teachers: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },

    // 🔹 WhatsApp Notification
    whatsapp_notify: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },

// 🔹 WhatsApp Number (optional)
    whatsapp_number: {
      type: DataTypes.STRING
    },

    // 🔹 Multi-tenant support
    school_code: {
      type: DataTypes.STRING,
      allowNull: false
    }

  }, {
    tableName: "holidays",
    timestamps: true
  });
};
