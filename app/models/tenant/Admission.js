module.exports = (sequelize, DataTypes) => {
  return sequelize.define("Admission", {

    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    // 🔹 Parent Info
    parent_name: {
      type: DataTypes.STRING,
      allowNull: false
    },

    parent_phone_number: {
      type: DataTypes.STRING,
      allowNull: false
    },

    parent_email: {
      type: DataTypes.STRING,
      validate: {
        isEmail: true
      }
    },

    // 🔹 Student Info
    student_name: {
      type: DataTypes.STRING,
      allowNull: false
    },

    student_date_of_birth: {
      type: DataTypes.DATEONLY
    },

    // 🔹 Admission Details
    class_applying_for: {
      type: DataTypes.STRING
    },

    enquiry_date: {
      type: DataTypes.DATEONLY
    },

    enquiry_source: {
      type: DataTypes.STRING // e.g., Online, Walk-in, Referral
    },

    referred_by: {
      type: DataTypes.STRING
    },

    notes: {
      type: DataTypes.TEXT
    },

    // 🔹 Status Tracking
    status: {
      type: DataTypes.ENUM("new", "contacted", "converted", "rejected"),
      defaultValue: "new"
    }

  }, {
    tableName: "admissions",
    timestamps: true
  });
};