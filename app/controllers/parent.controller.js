const { Op } = require("sequelize");
const jwt = require("jsonwebtoken");
const { connectTenant } = require("../../config/tenantManager");
const School = require("../models/master/School");
const ParentModel = require("../models/tenant/parent");

exports.parentLogin = async (req, res) => {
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

    const tenantDB = await connectTenant(school.db_name);
    const Parent = ParentModel(tenantDB);

    const parent = await Parent.findOne({
      where: {
        [Op.or]: [
          { email: identifier },
          { phone: identifier },
        ],
        school_code,
      },
    });

    if (!parent) {
      return res.status(404).json({
        success: false,
        message: "Parent not found",
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000);
    const otp_expiry = new Date(Date.now() + 5 * 60 * 1000);

    await parent.update({ otp, otp_expiry });

    console.log("📩 OTP for parent", identifier, ":", otp);

    return res.json({
      success: true,
      message: "OTP sent successfully",
      school_code,
      otp: process.env.NODE_ENV === "development" ? otp : undefined,
    });
  } catch (error) {
    console.error("❌ Parent Login Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

exports.verifyParentOtp = async (req, res) => {
  try {
    let { school_code, identifier, otp } = req.body;

    if (!school_code || !identifier || !otp) {
      return res.status(400).json({
        success: false,
        message: "school_code, identifier, otp required",
      });
    }

    identifier = identifier.trim().toLowerCase();

    const school = await School.findOne({
      where: { school_code },
    });

    if (!school) {
      return res.status(404).json({
        success: false,
        message: "School not found",
      });
    }

    const tenantDB = await connectTenant(school.db_name);
    const Parent = ParentModel(tenantDB);

    const parent = await Parent.findOne({
      where: {
        [Op.or]: [
          { email: identifier },
          { phone: identifier },
        ],
        school_code,
      },
    });

    if (!parent) {
      return res.status(404).json({
        success: false,
        message: "Parent not found",
      });
    }

    if (!parent.otp || parent.otp !== otp) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    if (parent.otp_expiry && new Date() > parent.otp_expiry) {
      return res.status(400).json({
        success: false,
        message: "OTP expired",
      });
    }

    await parent.update({ otp: null, otp_expiry: null });

    const token = jwt.sign(
      {
        id: parent.id,
        school_code: school.school_code,
        role: "Parent",
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.json({
      success: true,
      message: "Login successful",
      token,
      school_code: school.school_code,
      user: {
        id: parent.id,
        parent_name: parent.parent_name,
        email: parent.email,
        phone: parent.phone,
        student_admission_number: parent.student_admission_number,
      },
    });
  } catch (error) {
    console.error("❌ Verify Parent OTP Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

exports.createParent = async (req, res) => {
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

    if (!school) {
      return res.status(404).json({
        success: false,
        message: "School not found",
      });
    }

    // =========================
    // 3. CONNECT TENANT DB
    // =========================
    const tenantDB = await connectTenant(school.db_name);
    const Parent = ParentModel(tenantDB);

    await tenantDB.sync();

    // =========================
    // 4. VALIDATION (ONLY REQUIRED FIELDS)
    // =========================
    const {
      parent_name,
      phone,
      student_admission_number
    } = req.body;

    if (!parent_name || !phone || !student_admission_number) {
      return res.status(400).json({
        success: false,
        message: "parent_name, phone, student_admission_number are required",
      });
    }

    // =========================
    // 5. DUPLICATE CHECK (per school)
    // =========================
    const existing = await Parent.findOne({
      where: {
        phone,
        school_code
      },
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: "Parent already exists",
      });
    }

    // =========================
    // 6. CREATE PARENT (ONLY YOUR FIELDS)
    // =========================
    const parent = await Parent.create({
      parent_name: req.body.parent_name,
      relation: req.body.relation,
      occupation: req.body.occupation,

      email: req.body.email,
      phone: req.body.phone,
      whatsapp_number: req.body.whatsapp_number,
      address: req.body.address,

      student_admission_number: req.body.student_admission_number,

      school_code: school_code,
      status: req.body.status || "active"
    });

    // =========================
    // RESPONSE
    // =========================
    return res.status(201).json({
      success: true,
      message: "Parent created successfully",
      data: parent,
    });

  } catch (error) {
    console.error("❌ Create Parent Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};