"use strict";

const firebaseConfig = {
  apiKey: "AIzaSyAwi6P3wexYgGUUDwXJ2Y2Bj-4ee4x3qZE",
  authDomain: "corso-parlo-italiano.firebaseapp.com",
  databaseURL: "https://corso-parlo-italiano-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "corso-parlo-italiano",
  storageBucket: "corso-parlo-italiano.firebasestorage.app",
  messagingSenderId: "221262867469",
  appId: "1:221262867469:web:8a6c84045fafeabcc03944",
  measurementId: "G-XFKLHY10TF"
};

const loginButton = document.getElementById("google-login");
const logoutButton = document.getElementById("google-logout");
const statusMessage = document.getElementById("status");
const accountPanel = document.getElementById("account");
const accountEmail = document.getElementById("account-email");
const accessStatus = document.getElementById("access-status");
const activationPanel = document.getElementById("activation-panel");
const requestNameInput = document.getElementById("request-display-name");
const requestEmailInput = document.getElementById("request-email");
const submitRequestButton = document.getElementById("submit-activation-request");
const activationStatus = document.getElementById("activation-status");
const adminPanel = document.getElementById("admin-panel");
const approvedEmailForm = document.getElementById("approved-email-form");
const approvedEmailInput = document.getElementById("approved-email");
const approvedEmailStatus = document.getElementById("approved-email-status");
const approvedEmailList = document.getElementById("approved-email-list");
const activationRequestList = document.getElementById("activation-request-list");
const adminRequestStatus = document.getElementById("admin-request-status");
const contactUrl = "https://shkolaitaliano.com/#contact";

let authStateCheck = 0;
let currentRequestUser = null;
let approvedEmailsRef = null;
let activationRequestsRef = null;
let profileListenerRef = null;
let profileListener = null;

function showStatus(element, message, isError = false) {
  element.textContent = message;
  element.classList.toggle("error", isError);
}

function setBusy(isBusy) {
  loginButton.disabled = isBusy;
  logoutButton.disabled = isBusy;
}

function setHidden(element, hidden) {
  element.hidden = hidden;
}

function stopAdminListeners() {
  if (approvedEmailsRef) approvedEmailsRef.off();
  if (activationRequestsRef) activationRequestsRef.off();
  approvedEmailsRef = null;
  activationRequestsRef = null;
}

function stopProfileListener() {
  if (profileListenerRef && profileListener) {
    profileListenerRef.off("value", profileListener);
  }
  profileListenerRef = null;
  profileListener = null;
}

async function getAdminToken(auth) {
  const user = auth.currentUser;
  if (!user) return null;
  const result = await user.getIdTokenResult(true);
  return result.claims.admin === true ? result : null;
}

async function rejectAccount(auth) {
  currentRequestUser = null;
  setHidden(activationPanel, true);
  setHidden(accountPanel, true);
  setHidden(adminPanel, true);
  setHidden(loginButton, true);
  setHidden(logoutButton, true);
  showStatus(statusMessage, "Questo account non è autorizzato. Ti reindirizzo ai contatti.", true);
  try {
    await auth.signOut();
  } catch (error) {
    console.error("Impossibile terminare la sessione non autorizzata:", error);
  }
  window.location.replace(contactUrl);
}

function renderApprovedEmails(snapshot, auth, database) {
  approvedEmailList.replaceChildren();
  const records = snapshot.val() || {};

  Object.entries(records)
    .sort(([, a], [, b]) => String(a?.email || "").localeCompare(String(b?.email || ""), "it"))
    .forEach(([key, record]) => {
      if (!record || typeof record.email !== "string") return;
      const row = document.createElement("article");
      row.className = "request-card";
      const email = document.createElement("p");
      email.textContent = `${record.email} · ${record.enabled === true ? "abilitata" : "disabilitata"}`;
      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "button button-secondary compact-button";
      toggle.textContent = record.enabled === true ? "Disabilita" : "Riabilita";
      toggle.addEventListener("click", async () => {
        toggle.disabled = true;
        try {
          if (!await getAdminToken(auth)) throw new Error("Permesso amministratore mancante.");
          await database.ref(`approvedEmails/${key}/enabled`).set(record.enabled !== true);
        } catch (error) {
          console.error("Aggiornamento email approvata non riuscito:", error);
          showStatus(adminRequestStatus, "Impossibile aggiornare l’indirizzo autorizzato.", true);
          toggle.disabled = false;
        }
      });
      row.append(email, toggle);
      approvedEmailList.append(row);
    });

  if (!approvedEmailList.childElementCount) {
    const empty = document.createElement("p");
    empty.textContent = "Nessun indirizzo autorizzato.";
    approvedEmailList.append(empty);
  }
}

function createField(labelText, control) {
  const wrapper = document.createElement("label");
  wrapper.className = "request-field";
  wrapper.append(document.createTextNode(labelText), control);
  return wrapper;
}

function createSelect(options) {
  const select = document.createElement("select");
  for (const [value, label] of options) {
    select.add(new Option(label, value));
  }
  return select;
}

async function activateRequest({ uid, request, roleSelect, modeSelect, groupInput, unitsInput, button }, auth, database) {
  button.disabled = true;
  showStatus(adminRequestStatus, `Attivazione di ${request.email}…`);
  try {
    if (!await getAdminToken(auth)) throw new Error("Permesso amministratore mancante.");

    const email = ActivationPolicy.normalizeEmail(request.email);
    const approvalKey = ActivationPolicy.emailKey(email);
    const [inviteSnapshot, profileSnapshot] = await Promise.all([
      database.ref(`approvedEmails/${approvalKey}`).once("value"),
      database.ref(`profiles/${uid}`).once("value")
    ]);
    const invite = inviteSnapshot.val();
    if (!invite || invite.enabled !== true || ActivationPolicy.normalizeEmail(invite.email) !== email) {
      throw new Error("L’email della richiesta non è autorizzata o è già stata disattivata.");
    }
    if (profileSnapshot.exists()) {
      throw new Error("Questo account ha già un profilo. Non verrà sovrascritto.");
    }
    if (request.status !== "pending") {
      throw new Error("La richiesta non è più in attesa.");
    }

    const role = roleSelect.value;
    const groupId = groupInput.value.trim();
    const purchasedThroughOrder = Number(unitsInput.value);
    const profile = ActivationPolicy.buildActivatedProfile({
      email,
      role,
      mode: modeSelect.value,
      groupId,
      purchasedThroughOrder
    });
    const updates = {};

    if (role === "teacher") {
      if (!/^[A-Za-z0-9_-]{1,64}$/.test(groupId)) {
        throw new Error("Per assegnare un insegnante inserisci un ID gruppo valido.");
      }
      updates[`staffGroups/${uid}/${groupId}`] = true;
    }

    updates[`profiles/${uid}`] = profile;
    updates[`activationRequests/${uid}/status`] = "approved";
    updates[`approvedEmails/${approvalKey}/enabled`] = false;
    await database.ref().update(updates);
    showStatus(adminRequestStatus, `Profilo attivato per ${email}. L’utente può accedere di nuovo.`);
  } catch (error) {
    console.error("Attivazione profilo non riuscita:", error);
    showStatus(adminRequestStatus, error.message || "Impossibile attivare il profilo.", true);
    button.disabled = false;
  }
}

function renderActivationRequests(snapshot, auth, database) {
  activationRequestList.replaceChildren();
  const requests = snapshot.val() || {};

  Object.entries(requests)
    .sort(([, a], [, b]) => Number(a?.requestedAt || 0) - Number(b?.requestedAt || 0))
    .forEach(([uid, request]) => {
      if (!request || typeof request.email !== "string") return;
      const card = document.createElement("article");
      card.className = "request-card";
      const heading = document.createElement("h4");
      heading.textContent = request.displayName || "Richiesta senza nome";
      const summary = document.createElement("p");
      summary.textContent = `${request.email} · UID ${uid}`;
      const state = document.createElement("p");
      state.textContent = `Stato: ${request.status || "sconosciuto"}`;
      card.append(heading, summary, state);

      if (request.status === "pending") {
        const roleSelect = createSelect([
          ["student", "Studente"],
          ["teacher", "Insegnante"]
        ]);
        const modeSelect = createSelect([
          ["online", "Online"],
          ["distance", "A distanza"],
          ["autonomous", "Autonomo"]
        ]);
        const groupInput = document.createElement("input");
        groupInput.value = "gruppo-test";
        groupInput.autocomplete = "off";
        groupInput.required = true;
        const unitsInput = document.createElement("input");
        unitsInput.type = "number";
        unitsInput.min = "0";
        unitsInput.step = "1";
        unitsInput.value = "0";
        unitsInput.hidden = true;
        const groupField = createField("ID gruppo", groupInput);
        const modeField = createField("Modalità studente", modeSelect);
        const unitsField = createField("Unità acquistate (autonomo)", unitsInput);
        unitsField.hidden = true;
        const updateFields = () => {
          const autonomous = roleSelect.value === "student" && modeSelect.value === "autonomous";
          modeField.hidden = roleSelect.value !== "student";
          groupField.hidden = autonomous;
          unitsField.hidden = !autonomous;
        };
        roleSelect.addEventListener("change", updateFields);
        modeSelect.addEventListener("change", updateFields);
        updateFields();

        const roleField = createField("Tipo di profilo", roleSelect);
        const activateButton = document.createElement("button");
        activateButton.type = "button";
        activateButton.className = "button";
        activateButton.textContent = "Verifica e attiva profilo";
        activateButton.addEventListener("click", () => {
          void activateRequest({
            uid, request, roleSelect, modeSelect, groupInput, unitsInput, button: activateButton
          }, auth, database);
        });
        card.append(roleField, modeField, groupField, unitsField, activateButton);
      }
      activationRequestList.append(card);
    });

  if (!activationRequestList.childElementCount) {
    const empty = document.createElement("p");
    empty.textContent = "Nessuna richiesta di attivazione.";
    activationRequestList.append(empty);
  }
}

function startAdminListeners(auth, database) {
  stopAdminListeners();
  approvedEmailsRef = database.ref("approvedEmails");
  activationRequestsRef = database.ref("activationRequests");
  approvedEmailsRef.on("value", snapshot => renderApprovedEmails(snapshot, auth, database), error => {
    console.error("Lettura email autorizzate non riuscita:", error);
    showStatus(adminRequestStatus, "Impossibile leggere le email autorizzate.", true);
  });
  activationRequestsRef.on("value", snapshot => renderActivationRequests(snapshot, auth, database), error => {
    console.error("Lettura richieste di attivazione non riuscita:", error);
    showStatus(adminRequestStatus, "Impossibile leggere le richieste.", true);
  });
}

try {
  firebase.initializeApp(firebaseConfig);
  const auth = firebase.auth();
  const database = firebase.database();
  const provider = new firebase.auth.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });

  approvedEmailForm.addEventListener("submit", async event => {
    event.preventDefault();
    approvedEmailStatus.classList.remove("error");
    const email = ActivationPolicy.normalizeEmail(approvedEmailInput.value);
    if (!approvedEmailInput.validity.valid || !email) {
      showStatus(approvedEmailStatus, "Inserisci un indirizzo email valido.", true);
      return;
    }

    const button = approvedEmailForm.querySelector("button");
    button.disabled = true;
    try {
      if (!await getAdminToken(auth)) throw new Error("Permesso amministratore mancante.");
      const key = ActivationPolicy.emailKey(email);
      await database.ref(`approvedEmails/${key}`).set({ email, enabled: true });
      approvedEmailInput.value = "";
      showStatus(approvedEmailStatus, "Email autorizzata. L’utente può accedere e inviare la richiesta.");
    } catch (error) {
      console.error("Salvataggio email autorizzata non riuscito:", error);
      showStatus(approvedEmailStatus, "Impossibile autorizzare l’indirizzo. Verifica le regole Firebase.", true);
    } finally {
      button.disabled = false;
    }
  });

  submitRequestButton.addEventListener("click", async () => {
    const user = currentRequestUser;
    const displayName = requestNameInput.value.trim();
    if (!user || displayName.length < 2 || displayName.length > 100) {
      showStatus(activationStatus, "Inserisci nome e cognome (da 2 a 100 caratteri).", true);
      return;
    }

    submitRequestButton.disabled = true;
    try {
      const token = await user.getIdTokenResult(true);
      const email = ActivationPolicy.normalizeEmail(user.email);
      const approvalKey = ActivationPolicy.emailKey(email);
      const approvalSnapshot = await database.ref(`approvedEmails/${approvalKey}`).once("value");
      const approval = approvalSnapshot.val();
      const requestRef = database.ref(`activationRequests/${user.uid}`);
      const existing = await requestRef.once("value");
      if (!ActivationPolicy.canSubmitActivationRequest({
        user,
        token,
        approval,
        existingRequest: existing.exists()
      })) {
        if (existing.exists()) {
          showStatus(activationStatus, existing.val()?.status === "pending"
            ? "La tua richiesta è già stata inviata. Attendi la verifica dell’amministratore."
            : `La richiesta risulta: ${existing.val()?.status || "in lavorazione"}.`);
          return;
        }
        throw new Error("L’email non è più autorizzata. Contatta la scuola.");
      }

      await requestRef.set({
        email,
        displayName,
        approvalKey,
        status: "pending",
        requestedAt: firebase.database.ServerValue.TIMESTAMP
      });
      requestNameInput.disabled = true;
      showStatus(activationStatus, "Richiesta inviata. L’amministratore verificherà i dati; dopo l’attivazione potrai accedere di nuovo.");
    } catch (error) {
      console.error("Invio richiesta di attivazione non riuscito:", error);
      showStatus(activationStatus, error.message || "Impossibile inviare la richiesta. Riprova.", true);
    } finally {
      submitRequestButton.disabled = false;
    }
  });

  loginButton.addEventListener("click", async () => {
    showStatus(statusMessage, "Accesso Google in corso…");
    setBusy(true);
    try {
      await auth.signInWithPopup(provider);
    } catch (error) {
      const message = error?.code === "auth/popup-closed-by-user"
        ? "Accesso annullato."
        : "Accesso non riuscito. Riprova o contatta l’amministratore.";
      showStatus(statusMessage, message, true);
    } finally {
      setBusy(false);
    }
  });

  logoutButton.addEventListener("click", async () => {
    setBusy(true);
    try {
      stopAdminListeners();
      stopProfileListener();
      await auth.signOut();
      showStatus(statusMessage, "Hai effettuato la disconnessione.");
    } catch (error) {
      console.error("Disconnessione non riuscita:", error);
      showStatus(statusMessage, "Non è stato possibile uscire. Riprova.", true);
    } finally {
      setBusy(false);
    }
  });

  auth.onAuthStateChanged(async user => {
    const check = ++authStateCheck;
    stopAdminListeners();
    stopProfileListener();
    currentRequestUser = null;
    setHidden(adminPanel, true);
    setHidden(activationPanel, true);

    if (!user) {
      loginButton.hidden = false;
      logoutButton.hidden = true;
      accountPanel.hidden = true;
      accountEmail.textContent = "";
      accessStatus.textContent = "";
      requestNameInput.disabled = false;
      showStatus(statusMessage, "Accedi con l’account Google associato al tuo profilo.");
      return;
    }

    loginButton.hidden = true;
    logoutButton.hidden = false;
    accountPanel.hidden = true;
    setBusy(true);
    showStatus(statusMessage, "Verifica dell’account e dei permessi…");

    try {
      const token = await user.getIdTokenResult(true);
      const isAdmin = token.claims.admin === true;
      if (isAdmin) {
        accountEmail.textContent = user.email || "Account Google";
        accessStatus.textContent = "Account verificato · ruolo: admin.";
        accountPanel.hidden = false;
        adminPanel.hidden = false;
        showStatus(statusMessage, "Account amministratore autorizzato.");
        startAdminListeners(auth, database);
        return;
      }

      if (!user.email || token.claims.email_verified !== true) {
        await rejectAccount(auth);
        return;
      }

      const profileRef = database.ref(`profiles/${user.uid}`);
      const profileSnapshot = await profileRef.once("value");
      if (check !== authStateCheck) return;

      if (profileSnapshot.exists()) {
        const role = window.ParloAccessPolicy.getAuthorizedRole(profileSnapshot.val(), user.email, false);
        if (!role) {
          await rejectAccount(auth);
          return;
        }
        accountEmail.textContent = user.email;
        accessStatus.textContent = `Account verificato · ruolo: ${role}.`;
        accountPanel.hidden = false;
        showStatus(statusMessage, "Account autorizzato.");
        profileListenerRef = profileRef;
        profileListener = snapshot => {
          if (!snapshot.exists()) {
            void rejectAccount(auth);
            return;
          }
          const currentRole = window.ParloAccessPolicy.getAuthorizedRole(snapshot.val(), user.email, false);
          if (!currentRole) void rejectAccount(auth);
        };
        profileRef.on("value", profileListener, error => {
          console.error("Controllo del profilo non riuscito:", error);
          showStatus(statusMessage, "Impossibile verificare il profilo. Ricarica la pagina.", true);
        });
        return;
      }

      const email = ActivationPolicy.normalizeEmail(user.email);
      const approvalKey = ActivationPolicy.emailKey(email);
      const approvalSnapshot = await database.ref(`approvedEmails/${approvalKey}`).once("value");
      if (check !== authStateCheck) return;
      const approval = approvalSnapshot.val();
      if (!approval || approval.enabled !== true || ActivationPolicy.normalizeEmail(approval.email) !== email) {
        await rejectAccount(auth);
        return;
      }

      currentRequestUser = user;
      requestEmailInput.value = user.email;
      activationPanel.hidden = false;
      const requestSnapshot = await database.ref(`activationRequests/${user.uid}`).once("value");
      if (check !== authStateCheck) return;
      if (requestSnapshot.exists()) {
        requestNameInput.value = requestSnapshot.val()?.displayName || "";
        requestNameInput.disabled = true;
        submitRequestButton.disabled = true;
        const requestStatus = requestSnapshot.val()?.status;
        showStatus(activationStatus, requestStatus === "pending"
          ? "Richiesta già inviata. Attendi la verifica dell’amministratore."
          : `Richiesta registrata: ${requestStatus || "in lavorazione"}.`);
      } else {
        requestNameInput.value = "";
        requestNameInput.disabled = false;
        submitRequestButton.disabled = false;
        showStatus(activationStatus, "Email riconosciuta. Completa il modulo per chiedere l’attivazione.");
      }
      showStatus(statusMessage, "Account riconosciuto: completa la richiesta di attivazione.");
    } catch (error) {
      if (check !== authStateCheck) return;
      console.error("Verifica autorizzazione non riuscita:", error);
      showStatus(statusMessage, "Impossibile verificare i permessi. Riprova più tardi.", true);
    } finally {
      if (check === authStateCheck) setBusy(false);
    }
  }, error => {
    console.error("Verifica sessione Firebase non riuscita:", error);
    showStatus(statusMessage, "Impossibile verificare la sessione. Ricarica la pagina.", true);
  });
} catch (error) {
  console.error("Inizializzazione Firebase non riuscita:", error);
  loginButton.disabled = true;
  showStatus(statusMessage, "Servizio di accesso non disponibile. Riprova più tardi.", true);
}
