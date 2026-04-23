// const { connectTenant } = require("../../config/tenantManager");
// const School = require("../models/master/School");
// const StaffModel = require("../models/tenant/Staff");


// exports.createStaff = async (req, res) => {
//   try {
//     // =========================
//     // 1. GET school_code FROM HEADER
//     // =========================
//     const school_code = req.headers["school_code"];

//     console.log("👉 Header school_code:", school_code);

//     if (!school_code) {
//       return res.status(400).json({
//         success: false,
//         message: "school_code header is required",
//       });
//     }

//     // =========================
//     // 2. FIND SCHOOL (MASTER DB)
//     // =========================
//     const school = await School.findOne({
//       where: { school_code },
//     });

//     console.log("👉 School found:", school ? school.db_name : "NOT FOUND");

//     if (!school) {
//       return res.status(404).json({
//         success: false,
//         message: "School not found",
//       });
//     }

//     // =========================
//     // 3. CONNECT TENANT DB
//     // =========================
//     const tenantDB = await connectTenant(school.db_name);

//     // =========================
//     // 4. LOAD MODEL
//     // =========================
//     const Staff = StaffModel(tenantDB);

//     // =========================
//     // 5. SYNC TABLE
//     // =========================
//     await tenantDB.sync();

//     // =========================
//     // 6. DUPLICATE CHECK
//     // =========================
//     const existing = await Staff.findOne({
//       where: { phone: req.body.phone },
//     });

//     if (existing) {
//       return res.status(409).json({
//         success: false,
//         message: "Staff already exists",
//       });
//     }

//     // =========================
//     // 7. CREATE STAFF
//     // =========================
//     const staff = await Staff.create({
//       ...req.body,
//       school_code, // from header
//       role: req.body.role || "Staff",
//       status: "active",
//       is_verified: true,
//     });

//     // =========================
//     // RESPONSE
//     // =========================
//     return res.status(201).json({
//       success: true,
//       message: "Staff created successfully",
//       data: staff,
//     });

//   } catch (error) {
//     console.error("❌ Create Staff Error:", error);

//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };




const { connectTenant } = require("../../config/tenantManager");
const School = require("../models/master/School");
const StaffModel = require("../models/tenant/Staff");

exports.createStaff = async (req, res) => {
  try {
    // =========================
    // 1. GET school_code FROM HEADER
    // =========================
    const school_code = req.headers["school_code"]?.toUpperCase();

    console.log("👉 Header school_code:", school_code);

    if (!school_code) {
      return res.status(400).json({
        success: false,
        message: "school_code header is required",
      });
    }

    // =========================
    // 2. FIND SCHOOL (MASTER DB)
    // =========================
    const school = await School.findOne({
      where: { school_code },
    });

    console.log("👉 School found:", school ? school.db_name : "NOT FOUND");

    if (!school) {
      return res.status(404).json({
        success: false,
        message: "School not found",
      });
    }

    // =========================
    // 3. CONNECT TENANT DB (FIXED)
    // =========================
    const tenantDB = await connectTenant(school.db_name);

    // =========================
    // 4. LOAD MODEL
    // =========================
    const Staff = StaffModel(tenantDB);

    // =========================
    // 5. SYNC TABLE
    // =========================
    await tenantDB.sync();

    // =========================
    // 6. VALIDATION (added)
    // =========================
    if (!req.body.phone) {
      return res.status(400).json({
        success: false,
        message: "Phone is required",
      });
    }

    // =========================
    // 7. DUPLICATE CHECK
    // =========================
    const existing = await Staff.findOne({
      where: { phone: req.body.phone },
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: "Staff already exists",
      });
    }

    // =========================
    // 8. ROLE VALIDATION (added)
    // =========================
    const allowedRoles = ["Admin", "Teacher", "Accountant", "Staff"];
    if (req.body.role && !allowedRoles.includes(req.body.role)) {
      return res.status(400).json({
        success: false,
        message: `Invalid role. Allowed: ${allowedRoles.join(", ")}`,
      });
    }

    // =========================
    // 9. CREATE STAFF
    // =========================
    const staff = await Staff.create({
      ...req.body,
      school_code,
      role: req.body.role || "Staff",
      status: req.body.status || "active",
      is_verified: req.body.is_verified ?? true,
      is_logged_in: req.body.is_logged_in ?? false,
    });

    // =========================
    // RESPONSE
    // =========================
    return res.status(201).json({
      success: true,
      message: "Staff created successfully",
      data: staff,
    });

  } catch (error) {
    console.error("❌ Create Staff Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

