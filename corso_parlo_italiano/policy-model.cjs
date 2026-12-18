"use strict";

function isAdmin(user) {
  return user?.claims?.admin === true;
}

function isAssignedTeacher(user, groupId, state) {
  return Boolean(user?.uid && state.staffGroups?.[user.uid]?.[groupId] === true);
}

function getProfile(state, uid) {
  return state.profiles?.[uid];
}

function unitOrder(state, unitId) {
  return state.catalog?.unitOrder?.[unitId];
}

function canAccessGroupUnit(user, groupId, unitId, state) {
  if (!user?.uid) return false;
  if (unitOrder(state, unitId) === undefined) return false;
  if (isAdmin(user) || isAssignedTeacher(user, groupId, state)) return true;

  const profile = getProfile(state, user.uid);
  const order = unitOrder(state, unitId);
  if (!profile || profile.role !== "student" || order === undefined) return false;
  if (!["online", "distance"].includes(profile.mode) || profile.groupId !== groupId) return false;

  if (profile.active === true) {
    return order <= state.groups?.[groupId]?.settings?.enabledThroughOrder;
  }
  return profile.active === false && order <= profile.reachedThroughOrder;
}

function canWriteLiveResponse(user, groupId, unitId, state) {
  if (!user?.uid || isAdmin(user) || isAssignedTeacher(user, groupId, state)) return false;
  const profile = getProfile(state, user.uid);
  const order = unitOrder(state, unitId);
  return Boolean(
    profile &&
    profile.role === "student" &&
    profile.mode === "online" &&
    profile.active === true &&
    profile.groupId === groupId &&
    order !== undefined &&
    order <= state.groups?.[groupId]?.settings?.enabledThroughOrder
  );
}

function canAccessOwnUnit(user, unitId, state, { write = false } = {}) {
  if (!user?.uid) return false;
  if (!write && isAdmin(user)) return true;
  const profile = getProfile(state, user.uid);
  const order = unitOrder(state, unitId);
  if (!profile || profile.role !== "student" || order === undefined) return false;

  if (profile.mode === "autonomous") {
    return profile.active === true && order <= profile.purchasedThroughOrder;
  }
  if (!["online", "distance"].includes(profile.mode)) return false;
  if (profile.active === true) {
    return order <= state.groups?.[profile.groupId]?.settings?.enabledThroughOrder;
  }
  return profile.active === false && order <= profile.reachedThroughOrder;
}

function canReadStudentProfile(user, studentUid, state) {
  if (!user?.uid) return false;
  if (isAdmin(user) || user.uid === studentUid) return true;
  const student = getProfile(state, studentUid);
  return Boolean(
    student?.role === "student" &&
    ["online", "distance"].includes(student.mode) &&
    student.groupId &&
    isAssignedTeacher(user, student.groupId, state)
  );
}

function canReadPersonalWork(user, studentUid, unitId, state) {
  if (!user?.uid) return false;
  if (isAdmin(user)) return true;
  const student = getProfile(state, studentUid);
  if (user.uid === studentUid) {
    return canAccessOwnUnit(user, unitId, state);
  }
  return Boolean(
    student &&
    ["online", "distance"].includes(student.mode) &&
    student.groupId &&
    canAccessOwnUnit({ uid: studentUid }, unitId, state) &&
    isAssignedTeacher(user, student.groupId, state)
  );
}

function canReadHomework(user, studentUid, unitId, state) {
  if (!user?.uid) return false;
  if (isAdmin(user)) return true;
  const student = getProfile(state, studentUid);
  return Boolean(
    student &&
    ["online", "distance"].includes(student.mode) &&
    canAccessOwnUnit({ uid: studentUid }, unitId, state) &&
    (user.uid === studentUid || (student.groupId && isAssignedTeacher(user, student.groupId, state)))
  );
}

function canWriteHomework(user, studentUid, unitId, state) {
  const profile = getProfile(state, studentUid);
  return Boolean(
    user?.uid === studentUid &&
    profile &&
    ["online", "distance"].includes(profile.mode) &&
    profile.active === true &&
    canAccessOwnUnit(user, unitId, state, { write: true })
  );
}

function canWriteFeedback(user, studentUid, state) {
  if (!user?.uid) return false;
  if (isAdmin(user)) return true;
  const student = getProfile(state, studentUid);
  return Boolean(
    student &&
    ["online", "distance"].includes(student.mode) &&
    student.groupId &&
    isAssignedTeacher(user, student.groupId, state)
  );
}

function canManageProfiles(user) {
  return isAdmin(user);
}

module.exports = {
  canAccessGroupUnit,
  canAccessOwnUnit,
  canManageProfiles,
  canReadHomework,
  canReadPersonalWork,
  canReadStudentProfile,
  canWriteFeedback,
  canWriteHomework,
  canWriteLiveResponse
};
