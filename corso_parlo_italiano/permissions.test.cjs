"use strict";

const assert = require("node:assert/strict");
const { test } = require("node:test");
const rules = require("./database.rules.json").rules;
const policy = require("./policy-model.cjs");
const accessPolicy = require("./access-policy.js");
const activationPolicy = require("./activation-policy.js");

const state = {
  catalog: { unitOrder: { "000": 1, "001": 2, "002": 3 } },
  groups: {
    gruppoA: { settings: { enabledThroughOrder: 2 } },
    gruppoB: { settings: { enabledThroughOrder: 3 } }
  },
  staffGroups: {
    teacherA: { gruppoA: true },
    teacherB: { gruppoB: true }
  },
  profiles: {
    onlineA: {
      role: "student", mode: "online", active: true, groupId: "gruppoA",
      reachedThroughOrder: 2, purchasedThroughOrder: 0
    },
    distanceA: {
      role: "student", mode: "distance", active: true, groupId: "gruppoA",
      reachedThroughOrder: 2, purchasedThroughOrder: 0
    },
    inactiveA: {
      role: "student", mode: "online", active: false, groupId: "gruppoA",
      reachedThroughOrder: 1, purchasedThroughOrder: 0
    },
    autonomous: {
      role: "student", mode: "autonomous", active: true,
      reachedThroughOrder: 0, purchasedThroughOrder: 2
    },
    autonomousNoPurchase: {
      role: "student", mode: "autonomous", active: true,
      reachedThroughOrder: 0, purchasedThroughOrder: 0
    }
  }
};

const users = {
  admin: { uid: "admin", claims: { admin: true } },
  teacherA: { uid: "teacherA", claims: {} },
  teacherB: { uid: "teacherB", claims: {} },
  onlineA: { uid: "onlineA", claims: {} },
  distanceA: { uid: "distanceA", claims: {} },
  inactiveA: { uid: "inactiveA", claims: {} },
  autonomous: { uid: "autonomous", claims: {} },
  autonomousNoPurchase: { uid: "autonomousNoPurchase", claims: {} },
  outsider: { uid: "outsider", claims: {} },
  anonymous: null
};

test("Realtime Database rules remain deny-by-default at the root", () => {
  assert.equal(rules[".read"], false);
  assert.equal(rules[".write"], false);
});

test("the pilot exposes only approved-email, profile, and activation-request paths", () => {
  assert.deepEqual(Object.keys(rules).sort(), [
    ".read",
    ".write",
    "activationRequests",
    "approvedEmails",
    "profiles",
    "staffGroups"
  ]);
  assert.equal(rules.approvedEmails["$emailKey"][".write"], "auth != null && auth.token.admin == true");
  assert.equal(rules.activationRequests["$uid"][".write"].includes("auth.uid == $uid"), true);
  assert.equal(rules.activationRequests["$uid"][".write"].includes("auth.token.email_verified == true"), true);
  assert.equal(rules.activationRequests["$uid"][".write"].includes("!data.exists()"), true);
  assert.equal(rules.activationRequests["$uid"][".read"].includes("!data.exists()"), true);
});

test("activation requests are tied to the verified and pre-approved Google email", () => {
  const user = { uid: "student-uid", email: "Student@example.com" };
  const token = { claims: { email_verified: true } };
  const approval = { email: "student@example.com", enabled: true };
  assert.equal(activationPolicy.canSubmitActivationRequest({ user, token, approval }), true);
  assert.equal(activationPolicy.canSubmitActivationRequest({ user, token, approval: { ...approval, enabled: false } }), false);
  assert.equal(activationPolicy.canSubmitActivationRequest({ user, token: { claims: {} }, approval }), false);
  assert.equal(activationPolicy.canSubmitActivationRequest({ user: { ...user, email: "other@example.com" }, token, approval }), false);
  assert.equal(activationPolicy.canSubmitActivationRequest({ user, token, approval, existingRequest: true }), false);
  assert.match(activationPolicy.emailKey(user.email), /^[A-Za-z0-9_-]+$/);
  assert.equal(activationPolicy.emailKey(user.email), activationPolicy.emailKey(" student@example.com "));
});

test("admin activation creates group modes or an autonomous profile with purchase limit", () => {
  assert.deepEqual(activationPolicy.buildActivatedProfile({
    email: "ONLINE@example.com",
    role: "student",
    mode: "online",
    groupId: "gruppo-a",
    purchasedThroughOrder: 0
  }), {
    email: "online@example.com",
    role: "student",
    active: true,
    mode: "online",
    reachedThroughOrder: 0,
    groupId: "gruppo-a",
    purchasedThroughOrder: 0
  });
  assert.equal(activationPolicy.buildActivatedProfile({
    email: "distance@example.com",
    role: "student",
    mode: "distance",
    groupId: "gruppo-b",
    purchasedThroughOrder: 0
  }).mode, "distance");
  assert.deepEqual(activationPolicy.buildActivatedProfile({
    email: "autonomous@example.com",
    role: "student",
    mode: "autonomous",
    groupId: "",
    purchasedThroughOrder: 4
  }), {
    email: "autonomous@example.com",
    role: "student",
    active: true,
    mode: "autonomous",
    reachedThroughOrder: 0,
    purchasedThroughOrder: 4
  });
  assert.deepEqual(activationPolicy.buildActivatedProfile({
    email: "teacher@example.com",
    role: "teacher",
    mode: "online",
    groupId: "gruppo-a",
    purchasedThroughOrder: 0
  }), { email: "teacher@example.com", role: "teacher", active: true });
  assert.throws(() => activationPolicy.buildActivatedProfile({
    email: "student@example.com",
    role: "student",
    mode: "online",
    groupId: "",
    purchasedThroughOrder: 0
  }));
  assert.throws(() => activationPolicy.buildActivatedProfile({
    email: "student@example.com",
    role: "student",
    mode: "autonomous",
    groupId: "",
    purchasedThroughOrder: -1
  }));
});

test("login accepts only approved student/teacher profiles matching the Google email or an admin claim", () => {
  assert.equal(accessPolicy.getAuthorizedRole({ role: "student", email: "student@example.com" }, "STUDENT@example.com"), "student");
  assert.equal(accessPolicy.getAuthorizedRole({ role: "teacher", email: "teacher@example.com" }, "teacher@example.com"), "teacher");
  assert.equal(accessPolicy.getAuthorizedRole({ role: "student", email: "student@example.com", active: false }, "student@example.com"), "student");
  assert.equal(accessPolicy.getAuthorizedRole(null, "unlisted@example.com", false), null);
  assert.equal(accessPolicy.getAuthorizedRole({ role: "student", email: "different@example.com" }, "unlisted@example.com", false), null);
  assert.equal(accessPolicy.getAuthorizedRole({ role: "admin", email: "admin@example.com" }, "admin@example.com", false), null);
  assert.equal(accessPolicy.getAuthorizedRole(null, "admin@example.com", true), "admin");
});

const accessCases = [
  ["anonymous cannot read group units", "canAccessGroupUnit", "anonymous", "gruppoA", "000", false],
  ["admin can read every group unit", "canAccessGroupUnit", "admin", "gruppoB", "002", true],
  ["assigned teacher can read assigned group", "canAccessGroupUnit", "teacherA", "gruppoA", "002", true],
  ["teacher cannot read an unassigned group", "canAccessGroupUnit", "teacherA", "gruppoB", "000", false],
  ["known staff cannot read nonexistent unit IDs", "canAccessGroupUnit", "teacherA", "gruppoA", "999", false],
  ["active online student can read enabled group unit", "canAccessGroupUnit", "onlineA", "gruppoA", "001", true],
  ["active distance student can read enabled group unit", "canAccessGroupUnit", "distanceA", "gruppoA", "001", true],
  ["student cannot read a unit not enabled for group", "canAccessGroupUnit", "onlineA", "gruppoA", "002", false],
  ["student cannot read another group's unit", "canAccessGroupUnit", "onlineA", "gruppoB", "000", false],
  ["inactive student retains reached unit", "canAccessGroupUnit", "inactiveA", "gruppoA", "000", true],
  ["inactive student cannot access a later group unit", "canAccessGroupUnit", "inactiveA", "gruppoA", "001", false],
  ["autonomous student cannot read group live units", "canAccessGroupUnit", "autonomous", "gruppoA", "000", false]
];

for (const [name, method, userKey, groupId, unitId, expected] of accessCases) {
  test(name, () => {
    assert.equal(policy[method](users[userKey], groupId, unitId, state), expected);
  });
}

test("only active online students can write shared live responses", () => {
  assert.equal(policy.canWriteLiveResponse(users.onlineA, "gruppoA", "001", state), true);
  assert.equal(policy.canWriteLiveResponse(users.distanceA, "gruppoA", "001", state), false);
  assert.equal(policy.canWriteLiveResponse(users.inactiveA, "gruppoA", "000", state), false);
  assert.equal(policy.canWriteLiveResponse(users.autonomous, "gruppoA", "000", state), false);
  assert.equal(policy.canWriteLiveResponse(users.outsider, "gruppoA", "000", state), false);
});

test("autonomous access is private and limited to purchased units", () => {
  assert.equal(policy.canAccessOwnUnit(users.autonomous, "001", state), true);
  assert.equal(policy.canAccessOwnUnit(users.autonomous, "002", state), false);
  assert.equal(policy.canAccessOwnUnit(users.autonomousNoPurchase, "000", state), false);
  assert.equal(policy.canAccessOwnUnit(users.autonomousNoPurchase, "001", state), false);
  assert.equal(policy.canAccessOwnUnit(users.autonomous, "001", state, { write: true }), true);
  assert.equal(policy.canAccessOwnUnit(users.outsider, "001", state), false);
});

test("student profiles and private work are visible only to the student, admins, and assigned teachers", () => {
  assert.equal(policy.canReadStudentProfile(users.onlineA, "onlineA", state), true);
  assert.equal(policy.canReadStudentProfile(users.teacherA, "onlineA", state), true);
  assert.equal(policy.canReadStudentProfile(users.teacherB, "onlineA", state), false);
  assert.equal(policy.canReadStudentProfile(users.onlineA, "distanceA", state), false);
  assert.equal(policy.canReadStudentProfile(users.admin, "onlineA", state), true);

  assert.equal(policy.canReadPersonalWork(users.teacherA, "onlineA", "001", state), true);
  assert.equal(policy.canReadPersonalWork(users.teacherA, "onlineA", "002", state), false);
  assert.equal(policy.canReadPersonalWork(users.teacherA, "autonomous", "001", state), false);
  assert.equal(policy.canReadPersonalWork(users.autonomous, "autonomous", "001", state), true);
  assert.equal(policy.canReadPersonalWork(users.autonomous, "autonomous", "002", state), false);
  assert.equal(policy.canReadPersonalWork(users.autonomous, "onlineA", "001", state), false);
});

test("homework is limited to online and distance students and feedback to assigned teachers", () => {
  assert.equal(policy.canWriteHomework(users.onlineA, "onlineA", "001", state), true);
  assert.equal(policy.canWriteHomework(users.distanceA, "distanceA", "001", state), true);
  assert.equal(policy.canWriteHomework(users.autonomous, "autonomous", "001", state), false);
  assert.equal(policy.canWriteHomework(users.inactiveA, "inactiveA", "000", state), false);
  assert.equal(policy.canReadHomework(users.teacherA, "onlineA", "001", state), true);
  assert.equal(policy.canReadHomework(users.teacherB, "onlineA", "001", state), false);
  assert.equal(policy.canReadHomework(users.autonomous, "autonomous", "001", state), false);
  assert.equal(policy.canReadHomework(users.onlineA, "onlineA", "002", state), false);
  assert.equal(policy.canReadHomework(users.inactiveA, "inactiveA", "000", state), true);
  assert.equal(policy.canWriteFeedback(users.teacherA, "onlineA", state), true);
  assert.equal(policy.canWriteFeedback(users.teacherB, "onlineA", state), false);
  assert.equal(policy.canWriteFeedback(users.autonomous, "onlineA", state), false);
  assert.equal(policy.canWriteFeedback(users.admin, "autonomous", state), true);
});

test("only administrators can manage student profiles and access assignments", () => {
  assert.equal(policy.canManageProfiles(users.admin), true);
  assert.equal(policy.canManageProfiles(users.teacherA), false);
  assert.equal(policy.canManageProfiles(users.onlineA), false);
  assert.equal(policy.canManageProfiles(users.anonymous), false);
});
