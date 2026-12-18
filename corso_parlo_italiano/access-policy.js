"use strict";

(function exposeAccessPolicy(global) {
  function getAuthorizedRole(profile, email, isAdmin) {
    if (isAdmin) return "admin";
    if (!profile || !["student", "teacher"].includes(profile.role)) return null;

    const accountEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
    const approvedEmail = typeof profile.email === "string"
      ? profile.email.trim().toLowerCase()
      : "";

    if (!accountEmail || !approvedEmail || accountEmail !== approvedEmail) return null;
    return profile.role;
  }

  const policy = Object.freeze({ getAuthorizedRole });
  global.ParloAccessPolicy = policy;

  if (typeof module === "object" && module.exports) {
    module.exports = policy;
  }
})(globalThis);
