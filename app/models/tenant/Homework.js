const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  return sequelize.define("Homework", {

    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    // 🔹 Class & Section
    class_name: {
      type: DataTypes.STRING,
      allowNull: false
    },

    section: {
      type: DataTypes.STRING
    },

    // 🔹 Subject
    subject: {
      type: DataTypes.STRING,
      allowNull: false
    },

    // 🔹 Homework Title
    title: {
      type: DataTypes.STRING,
      allowNull: false
    },

    // 🔹 Due Date
    due_date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },

    // 🔹 Description
    description: {
      type: DataTypes.TEXT
    },

    // 🔹 File Attachment (PDF, Image, etc.)
    file_attachment: {
      type: DataTypes.STRING // file path / URL
    },

    // 🔹 Submission Type
    submission_type: {
      type: DataTypes.ENUM("online", "offline"),
      defaultValue: "offline"
    },

    // 🔹 Tracking (enable/disable)
    tracking_enabled: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },

    // 🔹 WhatsApp Preview Box
    whatsapp_preview: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },

    // 🔹 Status
    status: {
      type: DataTypes.ENUM("active", "inactive"),
      defaultValue: "active"
    },

    // 🔹 Multi-tenant support
    school_code: {
      type: DataTypes.STRING,
      allowNull: false
    }

  }, {
    tableName: "homeworks",
    timestamps: true
  });
};