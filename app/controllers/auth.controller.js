const { Op } = require("sequelize");
const jwt = require("jsonwebtoken");
const { Sequelize } = require("sequelize");
const { centralDB } = require("../../config/database.config");
const { connectTenant } = require("../../config/tenantManager");
const defineModels = require("../models/tenant");
const db = require("../models");
const School = require("../models/master/School");
const { sendOtpEmail, sendOtpSms } = require("../services/notification.service");

// // ================= SEND OTP =================
// exports.sendOtp = async (req, res) => {
//   try {
//     let { school_code, identifier } = req.body;

//     // ✅ Validation
//     if (!school_code || !identifier) {
//       return res.status(400).json({
//         success: false,
//         message: "school_code and identifier required"
//       });
//     }

//     identifier = identifier.trim().toLowerCase();

//     // ✅ Find school
//     const school = await School.findOne({ where: { school_code } });

//     if (!school) {
//       return res.status(404).json({
//         success: false,
//         message: "School not found"
//       });
//     }

//     console.log("Using DB:", school.db_name);

//     // ✅ Connect tenant DB
//     const tenantDB = await connectTenant(school.db_name);
//     const models = defineModels(tenantDB);

//     // ✅ Find user
//     const user = await models.Staff.findOne({
//       where: {
//         [Op.or]: [
//           { email: identifier },
//           { phone: identifier }
//         ]
//       }
//     });

//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: "User not found"
//       });
//     }

//     // ✅ Generate OTP
//     const otp = Math.floor(100000 + Math.random() * 900000);

//     // ⏰ Expiry: 5 minutes
//     const otp_expiry = new Date(Date.now() + 5 * 60 * 1000);

//     // ✅ Update user
//     await user.update({
//       otp,
//       otp_expiry,
//       status: "pending",
//       is_logged_in: false
//     });

//     console.log(`OTP for ${identifier}:`, otp);

//     const identifierType = identifier.includes("@") ? "email" : "phone";
//     let sent = false;

//     if (identifierType === "email") {
//       sent = await sendOtpEmail(identifier, otp, school.school_name);
//     } else {
//       sent = await sendOtpSms(identifier, otp);
//     }

//     if (!sent) {
//       console.log("Notification failed, OTP still valid:", otp);
//     }

//     return res.status(200).json({
//       success: true,
//       message: "OTP sent successfully",
//       school_code,
//       otp: process.env.NODE_ENV === "development" ? otp : undefined
//     });

//   } catch (error) {
//     console.error("Send OTP Error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Internal server error",
//       error: error.message
//     });
//   }
// };

exports.sendOtp = async (req, res) => {
  try {
    let { school_code, identifier } = req.body;

    if (!school_code || !identifier) {
      return res.status(400).json({
        success: false,
        message: "school_code and identifier required",
      });
    }

    school_code = school_code.trim().toUpperCase();

    const school = await School.findOne({
      where: { school_code },
    });

    if (!school) {
      return res.status(404).json({
        success: false,
        message: "School not found",
      });
    }

    console.log("✅ School:", school.school_name);

    const sequelize = await connectTenant(school.db_name);
    const models = defineModels(sequelize);
    const { Staff } = models;

    const user = await Staff.findOne({
      where: {
        [Op.or]: [
          { email: identifier },
          { phone: identifier },
        ],
      },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000);
    const otp_expiry = new Date(Date.now() + 5 * 60 * 1000);

    await user.update({ otp, otp_expiry });

    console.log("📩 OTP for", identifier, ":", otp);

    return res.json({
      success: true,
      message: "OTP sent successfully",
      school_code,
      otp: process.env.NODE_ENV === "development" ? otp : undefined,
    });
  } catch (error) {
    console.error("Send OTP Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

exports.verifyOtp = async (req, res) => {
  try {
    let { school_code, identifier, otp } = req.body;

    // ================= VALIDATION =================
    if (!school_code || !identifier || !otp) {
      return res.status(400).json({
        success: false,
        message: "school_code, identifier, otp required",
      });
    }

    identifier = identifier.trim().toLowerCase();

    // ================= FIND SCHOOL =================
    const school = await School.findOne({
      where: { school_code },
    });

    if (!school) {
      return res.status(404).json({
        success: false,
        message: "School not found",
      });
    }

    console.log("Using DB:", school.db_name);

    // ================= CONNECT TENANT DB =================
    const tenantDB = await connectTenant(school.db_name);
    const models = defineModels(tenantDB);

    // ================= FIND USER =================
    const user = await models.Staff.findOne({
      where: {
        [Op.or]: [
          { email: identifier },
          { phone: identifier },
        ],
      },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // ================= VERIFY OTP =================
    if (!user.otp || user.otp !== otp) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    // ================= CHECK OTP EXPIRY =================
    if (user.otp_expiry && new Date() > user.otp_expiry) {
      return res.status(400).json({
        success: false,
        message: "OTP expired",
      });
    }

    // ================= ACTIVATE USER =================
    user.otp = null;
    user.otp_expiry = null;
    user.is_verified = true;
    user.is_logged_in = true;
    user.status = "active";

    await user.save(); // 🔥 ensures DB update

    // ================= GENERATE TOKEN =================
    const token = jwt.sign(
      {
        id: user.id,
        school_code: school.school_code,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    // ================= FETCH UPDATED USER =================
    const updatedUser = await models.Staff.findByPk(user.id);

    // ================= RESPONSE =================
    return res.status(200).json({
      success: true,
      message: "OTP verified & account activated",
      token,
      school_code: school.school_code,
      user: {
        id: updatedUser.id,
        name: updatedUser.staff_name,
        email: updatedUser.email,
        phone: updatedUser.phone,
        role: updatedUser.role,
        status: updatedUser.status, // ✅ should be "active"
      },
    });

  } catch (error) {
    console.error("Verify OTP Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};