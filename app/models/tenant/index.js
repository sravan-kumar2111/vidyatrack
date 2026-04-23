const StaffModel = require("./Staff");
const ParentModel = require("./parent");
const StudentModel = require("./Student");
const HolidayModel = require("./Holiday");
const HomeworkModel = require("./Homework");

const defineModels = (sequelize) => {
  const Staff = StaffModel(sequelize);
  const Parent = ParentModel(sequelize);
  const Student = StudentModel(sequelize);
  const Holiday = HolidayModel(sequelize);
  const Homework = HomeworkModel(sequelize);

  return {
    Staff,
    Parent,
    Student,
    Holiday,
    Homework,
  };
};

module.exports = defineModels;