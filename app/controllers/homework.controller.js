const { connectTenant } = require("../../config/tenantManager");
const School = require("../models/master/School");
const HomeworkModel = require("../models/tenant/Homework");

exports.createHomework = async (req, res) => {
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
    const school = await School.findOne({ where: { school_code } });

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
    const Homework = HomeworkModel(tenantDB);

    await tenantDB.sync();

    // =========================
    // 4. VALIDATION (required fields)
    // =========================
    const {
      class_name,
      subject,
      title,
      due_date,
      submission_type
    } = req.body;

    if (!class_name || !subject || !title || !due_date) {
      return res.status(400).json({
        success: false,
        message: "class_name, subject, title, due_date are required",
      });
    }

    // ✅ ENUM validation (submission_type)
    const allowedSubmissionTypes = ["online", "offline"];
    if (submission_type && !allowedSubmissionTypes.includes(submission_type)) {
      return res.status(400).json({
        success: false,
        message: `Invalid submission_type. Allowed: ${allowedSubmissionTypes.join(", ")}`,
      });
    }

    // =========================
    // 5. OPTIONAL DUPLICATE CHECK
    // =========================
    const existing = await Homework.findOne({
      where: {
        class_name,
        subject,
        title,
        due_date
      },
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: "Homework already exists for same class, subject and date",
      });
    }

    // =========================
    // 6. CREATE HOMEWORK
    // =========================
    const homework = await Homework.create({
      class_name: req.body.class_name,
      section: req.body.section,

      subject: req.body.subject,
      title: req.body.title,
      due_date: req.body.due_date,

      description: req.body.description,
      file_attachment: req.body.file_attachment,

      submission_type: req.body.submission_type || "offline",
      tracking_enabled: req.body.tracking_enabled ?? true,
      whatsapp_preview: req.body.whatsapp_preview ?? false,

      school_code: school_code,
      status: req.body.status || "active"
    });

    // =========================
    // RESPONSE
    // =========================
    return res.status(201).json({
      success: true,
      message: "Homework created successfully",
      data: homework,
    });

  } catch (error) {
    console.error("❌ Create Homework Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};