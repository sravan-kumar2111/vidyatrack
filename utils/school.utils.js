exports.generateDbName = (schoolName) => {
  const base =
    "school_" +
    schoolName
      .toLowerCase()
      .replace(/\s+/g, "_")
      .replace(/[^a-z0-9_]/g, "")
      .substring(0, 40);

  const random = Math.floor(1000 + Math.random() * 9000);

  return `${base}_${random}`;
};