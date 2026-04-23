const express = require("express");
require("dotenv").config();

// 🔥 DB + SEEDER
const { centralDB } = require("./config/database.config");
const seedMasterRBAC = require("./app/seeders/masterRbacSeeder");

// 🔥 ROUTES
const MasterRoutes = require("./app/routes/Masterroutes");
const TenantRoutes = require("./app/routes/Tenantroutes"); 
const ParentRoutes = require("./app/routes/parent.routes");
const StudentRoutes = require("./app/routes/student.routes");
const HolidayRoutes = require("./app/routes/holiday.routes");
const HomeworkRoutes = require("./app/routes/homework.routes");
const AcademicRoutes = require("./app/routes/academic.routes");
const PeriodRoutes = require("./app/routes/period.routes");
const app = express();

// Middleware
app.use(express.json());
app.use("/api/auth", TenantRoutes);
app.use("/", AcademicRoutes);
app.use("/", HolidayRoutes);
app.use("/api/school", MasterRoutes);
app.use("/", StudentRoutes);
app.use("/", ParentRoutes);
app.use("/", HomeworkRoutes);
app.use("/", PeriodRoutes);


// Test route
app.get("/", (req, res) => {
  res.send("🚀 Server is working");
});

// ==========================
// 🔥 START SERVER FUNCTION
// ==========================
const startServer = async () => {
  try {
    // 1️⃣ Check DB instance
    if (!centralDB) {
      throw new Error("❌ centralDB is not defined. Check database.config.js export.");
    }

    // 2️⃣ Authenticate DB
    await centralDB.authenticate();
    console.log("✅ Database connected");

    // 3️⃣ Sync tables - with fallback cleanup
    try {
      await centralDB.sync({ alter: true });
      console.log("✅ Tables synced");
    } catch (syncErr) {
      if (syncErr.message.includes("null values")) {
        await centralDB.query('DELETE FROM "role_permissions" WHERE "role_id" IS NULL');
        await centralDB.query('DELETE FROM "permissions" WHERE name IS NULL');
        await centralDB.query('DELETE FROM "roles" WHERE name IS NULL');
        console.log("✅ Cleaned null values");
        await centralDB.sync({ alter: true });
        console.log("✅ Tables synced");
      } else {
        throw syncErr;
      }
    }

    // 4️⃣ Run RBAC Seeder (safe call)
    try {
      await seedMasterRBAC();
      console.log("ℹ️ RBAC seeded successfully");
    } catch (seedErr) {
      console.error("❌ RBAC Seeder Error:", seedErr.message);
    }

    // 5️⃣ Start server
    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });

  } catch (err) {
    console.error("❌ Server Startup Error:", err.message || err);
  }
};

// Start app
startServer();