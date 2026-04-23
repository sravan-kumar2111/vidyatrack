module.exports = (sequelize, DataTypes) => {
  return sequelize.define("Marketing", {

    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    // 🔹 Basic Info
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },

    role: {
      type: DataTypes.STRING // e.g., Telecaller, Field Executive, Manager
    },

    // 🔹 Contact Info
    email: {
      type: DataTypes.STRING,
      validate: {
        isEmail: true
      }
    },

    phone: {
      type: DataTypes.STRING,
      allowNull: false
    },

    whatsapp_number: {
      type: DataTypes.STRING
    },

    address: {
      type: DataTypes.TEXT
    },

    // 🔹 Job Info
    doj: {
      type: DataTypes.DATEONLY // Date of Joining
    },

    // 🔹 Closing Notes (Lead/Admission Notes)
    closing_notes: {
      type: DataTypes.TEXT
    },

    // 🔹 Status
    status: {
      type: DataTypes.ENUM("inactive", "active"),
      defaultValue: "active"
    }

  }, {
    tableName: "marketings",
    timestamps: true
  });
};