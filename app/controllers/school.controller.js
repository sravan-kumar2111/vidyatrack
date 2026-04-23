const { centralDB } = require("../../config/database.config");
const { Sequelize, DataTypes } = require("sequelize");
const School = require("../models/master/School");
const { v4: uuidv4 } = require("uuid");
const { createTenantDatabase } = require("../../config/tenantManager");
const StaffModel = require("../models/tenant/Staff");


// // ================================
// // DB NAME GENERATOR (SAFE + UNIQUE)
// // ================================
// const generateDbName = (school_code) => {
//   return (
//     "school_" +
//     school_code
//       .toLowerCase()
//       .replace(/[^a-z0-9]/g, "_") +
//     "_" +
//     Date.now()
//   );
// };

// // ================================
// // CREATE SCHOOL + TENANT DB
// // ================================
// exports.createSchool = async (req, res) => {
//   try {
//     const {
//       school_name,
//       email,
//       phone,
//       city,
//       state,
//       pincode,
//       board,
//       address,
//       whatbusiness,
//       name,
//       image,
//       website,
//       logo,
//       school_code,
//     } = req.body;

//     // =========================
//     // VALIDATION
//     // =========================
//     if (!school_name || !school_code) {
//       return res.status(400).json({
//         success: false,
//         message: "school_name and school_code required",
//       });
//     }

//     // =========================
//     // CHECK DUPLICATE SCHOOL
//     // =========================
//     const existingSchool = await School.findOne({
//       where: { school_code },
//     });

//     if (existingSchool) {
//       return res.status(400).json({
//         success: false,
//         message: "School already exists with this school_code",
//       });
//     }

//     // =========================
//     // GENERATE DB NAME
//     // =========================
//     const db_name = generateDbName(school_code);

//     console.log("👉 Creating Tenant DB:", db_name);

//     // =========================
//     // CREATE TENANT DB FIRST
//     // =========================
//     await createTenantDatabase(db_name);

//     console.log("✅ Tenant DB created");

//     // =========================
//     // SAVE SCHOOL IN CENTRAL DB
//     // =========================
//     const school = await School.create({
//       id: uuidv4(),
//       school_name,
//       email,
//       phone,
//       city,
//       state,
//       pincode,
//       board,
//       address,
//       whatbusiness,
//       name,
//       image,
//       website,
//       logo,
//       school_code,
//       db_name,
//     });

//     console.log("✅ School saved in central DB");

//     // =========================
//     // RESPONSE
//     // =========================
//     return res.status(201).json({
//       success: true,
//       message: "School + Tenant DB created successfully",
//       data: school,
//     });

//   } catch (error) {
//     console.error("❌ Create School Error:", error);

//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
const generateDbName = (school_code) => {
  return (
    "school_" +
    school_code
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "_") +
    "_" +
    Date.now()
  );
};

exports.createSchool = async (req, res) => {
  try {
    const {
      school_name,
      email,
      phone,
      city,
      state,
      pincode,
      board,
      address,
      whatbusiness,
      name,
      image,
      website,
      logo,
      school_code,
    } = req.body;

    if (!school_name || !school_code) {
      return res.status(400).json({
        success: false,
        message: "school_name and school_code required",
      });
    }

    const existingSchool = await School.findOne({
      where: { school_code },
    });

    if (existingSchool) {
      return res.status(400).json({
        success: false,
        message: "School already exists with this school_code",
      });
    }

    const db_name = generateDbName(school_code);

    console.log("👉 school_code received:", school_code);
    console.log("👉 Generated db_name:", db_name);

    // =========================
    // 1. CREATE TENANT DB
    // =========================
    console.log("👉 Creating tenant DB with name:", db_name);
    await createTenantDatabase(db_name);

    console.log("✅ Tenant DB created");

// 1. CONNECT TENANT DB
const tenantDB = new Sequelize(db_name, "postgres", "Sravan", {
  host: "localhost",
  dialect: "postgres",
  logging: false,
});

// 2. LOAD MODEL
const Staff = StaffModel(tenantDB);

// 3. SYNC TABLE
await tenantDB.sync();

// 4. CREATE SCHOOL ADMIN
await Staff.create({
  name: name || school_name + " Admin",
  email: email,
  phone: phone,
  school_code: school_code,
  role: "ADMIN",
  status: "active",
  is_verified: true,
});

console.log("✅ Admin saved in tenant DB");

    // =========================
    // 5. SAVE SCHOOL IN CENTRAL DB
    // =========================
    const school = await School.create({
      id: uuidv4(),
      school_name,
      email,
      phone,
      city,
      state,
      pincode,
      board,
      address,
      whatbusiness,
      name,
      image,
      website,
      logo,
      school_code: school_code.toUpperCase().trim(),
      db_name,
    });

    console.log("✅ School saved in central DB");

    return res.status(201).json({
      success: true,
      message: "School + Tenant DB + Admin created successfully",
      data: school,
    });

  } catch (error) {
    console.error("❌ Create School Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================================
// GET ALL SCHOOLS
// ================================
exports.getAllSchools = async (req, res) => {
  try {
    const schools = await School.findAll({
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({
      success: true,
      count: schools.length,
      data: schools,
    });
  } catch (error) {
    console.error("Get Schools Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// ================================
// GET SCHOOL BY ID
// ================================
exports.getSchoolById = async (req, res) => {
  try {
    const { id } = req.params;

    const school = await School.findByPk(id);

    if (!school) {
      return res.status(404).json({
        success: false,
        message: "School not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: school,
    });
  } catch (error) {
    console.error("Get School Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// ================================
// UPDATE SCHOOL
// ================================
exports.updateSchool = async (req, res) => {
  try {
    const { id } = req.params;

    const school = await School.findByPk(id);

    if (!school) {
      return res.status(404).json({
        success: false,
        message: "School not found",
      });
    }

    await school.update(req.body);

    return res.status(200).json({
      success: true,
      message: "School updated successfully",
      data: school,
    });
  } catch (error) {
    console.error("Update School Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// ================================
// DELETE SCHOOL
// ================================
exports.deleteSchool = async (req, res) => {
  try {
    const { id } = req.params;

    const school = await School.findByPk(id);

    if (!school) {
      return res.status(404).json({
        success: false,
        message: "School not found",
      });
    }

    await school.destroy();

    return res.status(200).json({
      success: true,
      message: "School deleted successfully",
    });
  } catch (error) {
    console.error("Delete School Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};