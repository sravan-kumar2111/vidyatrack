module.exports = (sequelize, DataTypes) => {
  return sequelize.define("StudyMaterial", {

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

    // 🔹 Title
    title: {
      type: DataTypes.STRING,
      allowNull: false
    },

    // 🔹 Resource Type (link or file)
    resource_type: {
      type: DataTypes.ENUM("link", "file"),
      allowNull: false
    },

    // 🔹 URL (for link)
    url: {
      type: DataTypes.STRING
    },

    // 🔹 File (for upload)
    file_attachment: {
      type: DataTypes.STRING // file path / URL
    },

    // 🔹 Description
    description: {
      type: DataTypes.TEXT
    }

  }, {
    tableName: "study_materials",
    timestamps: true,

  });
};