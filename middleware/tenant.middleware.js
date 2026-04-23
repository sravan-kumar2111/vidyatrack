const School = require("../app/models/master/School");
const { connectTenant } = require("../config/tenantManager");
const defineModels = require("../app/models/tenant");
module.exports = async (req, res, next) => {
  try {
    const { school_code } = req.user;

    const school = await School.findOne({ where: { school_code } });
    if (!school) {
      return res.status(404).json({ message: "School not found" });
    }

    const tenantDB = await connectTenant(school.db_name);

    // 🔥 IMPORTANT FIX
    const models = defineModels(tenantDB);

    req.tenantDB = tenantDB;
    req.models = models; // ✅ attach models

    next();

  } catch (err) {
    console.error("Tenant Middleware Error:", err);
    return res.status(500).json({ message: err.message });
  }
};

