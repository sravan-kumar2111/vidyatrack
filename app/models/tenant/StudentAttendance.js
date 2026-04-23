module.exports = (sequelize, DataTypes) => {
  return sequelize.define("StudentAttendance", {

    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    // 🔹 Class & Section
    class_id: {
      type: DataTypes.UUID,
      allowNull: false
    },

    section: {
      type: DataTypes.STRING
    },

    // 🔹 Date
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },

    // 🔹 Summary Counts
    present_count: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },

    absent_count: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },

    // 🔹 WhatsApp Notification
    whatsapp_notified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },

    // 🔹 Multi-tenant
    school_code: {
      type: DataTypes.STRING,
      allowNull: false
    },

    // 🔹 Status
    status: {
      type: DataTypes.ENUM("submitted", "draft"),
      defaultValue: "submitted"
    }

  }, {
    tableName: "student_attendances",
    timestamps: true,

   
  });
};