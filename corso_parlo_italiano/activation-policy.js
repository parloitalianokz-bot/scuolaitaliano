"use strict";

(function exposeActivationPolicy(global) {
  function normalizeEmail(email) {
    return typeof email === "string" ? email.trim().toLowerCase() : "";
  }

  function emailKey(email) {
    const normalizedEmail = normalizeEmail(email);
    if (!normalizedEmail || !/^[\x21-\x7E]+$/.test(normalizedEmail)) {
      throw new TypeError("L’indirizzo email deve contenere solo caratteri ASCII validi.");
    }
    return btoa(normalizedEmail)
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/g, "");
  }

  function canSubmitActivationRequest({ user, token, approval, existingRequest }) {
    const email = normalizeEmail(user?.email);
    return Boolean(
      user?.uid &&
      email &&
      token?.claims?.email_verified === true &&
      approval?.enabled === true &&
      normalizeEmail(approval.email) === email &&
      !existingRequest
    );
  }

  function buildActivatedProfile({ email, role, mode, groupId, purchasedThroughOrder }) {
    const normalizedEmail = normalizeEmail(email);
    if (!normalizedEmail || !["student", "teacher"].includes(role)) {
      throw new TypeError("Email o ruolo del profilo non validi.");
    }

    const profile = { email: normalizedEmail, role, active: true };
    if (role === "teacher") return profile;

    if (!["online", "distance", "autonomous"].includes(mode)) {
      throw new TypeError("Modalità studente non valida.");
    }
    profile.mode = mode;
    profile.reachedThroughOrder = 0;

    if (mode === "autonomous") {
      if (!Number.isInteger(purchasedThroughOrder) || purchasedThroughOrder < 0) {
        throw new TypeError("Numero di unità acquistate non valido.");
      }
      profile.purchasedThroughOrder = purchasedThroughOrder;
      return profile;
    }

    if (typeof groupId !== "string" || !/^[A-Za-z0-9_-]{1,64}$/.test(groupId)) {
      throw new TypeError("Per online o distanza serve un ID gruppo valido.");
    }
    profile.groupId = groupId;
    profile.purchasedThroughOrder = 0;
    return profile;
  }

  const policy = Object.freeze({
    buildActivatedProfile,
    canSubmitActivationRequest,
    emailKey,
    normalizeEmail
  });
  global.ActivationPolicy = policy;

  if (typeof module === "object" && module.exports) {
    module.exports = policy;
  }
})(globalThis);
