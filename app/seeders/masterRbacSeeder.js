const { Role, Permission, RolePermission } = require("../models");
const ACTIONS = ["create", "read", "update", "delete"];

const MODULES = [
  "Schools",
  "TeachingStaff",
  "NonTeachingStaff",
  "Students",
  "Parents",
  "Fees",
  "Homework",
  "Classes",
  "Subjects",
  "Exams",
  "Announcements",
  "Tutions",
  "Transport Fees",
  "Study Materials",
  "Subscriptions",
  "Support Tickets",
  "Marketing",
  "Payment Methods",
  "Notifications",
  "Library",
  "Results",
  "Attendance",
  "Transport",
  "Stock",
  "Accountants"
];

const ROLE_PERMISSION_MAP = {
  "Super Admin": "ALL",

  Admin: MODULES,

  Marketing: [
    "Schools",
    "Subscriptions",
    "Payment Methods",
    "Notifications",
  ],

  Teacher: [
    "Students",
    "Homework",
    "Classes",
    "Exams",
    "Announcements",
    "Tutions",
    "Study Materials",
    "Results",
    "Attendance",
    "Support Tickets",
    "Notifications",
    "Library",
    "Stock",
  ],

  Parents: {
    Homework: ["read"],
    Exams: ["read"],
    Tutions: ["read"],
    "Study Materials": ["read"],
    Results: ["read"],
    "Support Tickets": ["create", "read"],
    Fees: ["read"],
    Notifications: ["read"],
    Library: ["read"],
    Attendance: ["read"],
    Transport: ["read"],
    Accountants: ["read"],
    Announcements: ["read"],
    "Payment Methods": ["read"],
    Classes: ["read"],
    Students: ["read"],
  },
};

async function seedMasterRBAC() {
  try {
    const count = await Role.count();

    if (count > 0) {
      console.log("ℹ️ RBAC already seeded");
      return;
    }

    // ✅ 1. Create Roles
    const roles = await Role.bulkCreate(
      Object.keys(ROLE_PERMISSION_MAP).map((name) => ({ name })),
      { returning: true }
    );

    // ✅ 2. Create Permissions
   const permissionRows = [];

for (const module of MODULES) {
  for (const action of ACTIONS) {
    permissionRows.push({
      name: `${module}:${action}`
    });
  }
}

await Permission.bulkCreate(permissionRows);

    // ✅ 4. Assign Permissions
    const allPermissions = await Permission.findAll();
    const rolePermissionsData = [];

    for (const role of roles) {
      const rule = ROLE_PERMISSION_MAP[role.name];

      let allowedPermissions = [];

      if (rule === "ALL") {
        allowedPermissions = allPermissions;
      } else if (Array.isArray(rule)) {
        allowedPermissions = allPermissions.filter((p) => {
          const [permModule] = p.name.split(":");
          return rule.includes(permModule);
        });
      } else {
        allowedPermissions = allPermissions.filter((p) => {
          const [permModule, permAction] = p.name.split(":");
          return rule[permModule]?.includes(permAction);
        });
      }

      for (const perm of allowedPermissions) {
        rolePermissionsData.push({
          roleId: role.id,
          permissionId: perm.id
        });
      }
    }

    // ✅ BULK INSERT
    await RolePermission.bulkCreate(rolePermissionsData);

    console.log("✅ MASTER RBAC seeded successfully");

  } catch (error) {
    console.error("RBAC Seeder Error:", error);
  }
}

module.exports = seedMasterRBAC;