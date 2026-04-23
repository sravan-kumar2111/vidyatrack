module.exports = (sequelize, DataTypes) => {
  return sequelize.define("ExamResult", {

    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    // 🔹 Exam Info
    exam: {
      type: DataTypes.STRING,
      allowNull: false
      // e.g., Mid Term, Final Exam
    },

    type: {
      type: DataTypes.STRING
      // e.g., Theory, Practical
    },

    // 🔹 Class Info
    class_name: {
      type: DataTypes.STRING,
      allowNull: false
    },

    // 🔹 Student Info
    roll_number: {
      type: DataTypes.STRING,
      allowNull: false
    },

    student_name: {
      type: DataTypes.STRING,
      allowNull: false
    },

    // 🔹 Marks & Grade
    marks: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: false
    },

    grade: {
      type: DataTypes.STRING
    },

    // 🔹 Remarks
    remarks: {
      type: DataTypes.TEXT
    },

    // 🔹 Absent Flag
    is_absent: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    }

  }, {
    tableName: "exam_results",
    timestamps: true,

  
  });
};