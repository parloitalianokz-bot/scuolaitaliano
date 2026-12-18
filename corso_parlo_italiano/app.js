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
const adminTestTools = document.getElementById("admin-test-tools");
const createTestProfileButton = document.getElementById("create-test-profile");
const testStudentUidInput = document.getElementById("test-student-uid");
const testStudentEmailInput = document.getElementById("test-student-email");
const adminTestStatus = document.getElementById("admin-test-status");
const contactUrl = "https://shkolaitaliano.com/#contact";

let authStateCheck = 0;

function showStatus(message, isError = false) {
  statusMessage.textContent = message;
  statusMessage.classList.toggle("error", isError);
}

function setBusy(isBusy) {
  loginButton.disabled = isBusy;
  logoutButton.disabled = isBusy;
}

async function rejectAccount(auth) {
  accountPanel.hidden = true;
  loginButton.hidden = true;
  logoutButton.hidden = true;
  showStatus("Questo account non è autorizzato. Ti reindirizzo ai contatti.", true);

  try {
    await auth.signOut();
  } catch (error) {
    console.error("Impossibile terminare la sessione non autorizzata:", error);
  }

  window.location.replace(contactUrl);
}

try {
  firebase.initializeApp(firebaseConfig);
  const auth = firebase.auth();
  const database = firebase.database();
  const provider = new firebase.auth.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });

  createTestProfileButton.addEventListener("click", async () => {
    createTestProfileButton.disabled = true;
    adminTestStatus.textContent = "Creazione del profilo di test…";
    adminTestStatus.classList.remove("error");
    try {
      const currentUser = auth.currentUser;
      const token = currentUser ? await currentUser.getIdTokenResult(true) : null;
      if (!currentUser || token?.claims.admin !== true) {
        adminTestStatus.textContent = "Operazione negata: è richiesto un account amministratore.";
        adminTestStatus.classList.add("error");
        return;
      }

      const studentUid = testStudentUidInput.value.trim();
      const studentEmail = testStudentEmailInput.value.trim().toLowerCase();
      if (!/^[A-Za-z0-9_-]{1,128}$/.test(studentUid) || !testStudentEmailInput.validity.valid || !studentEmail) {
        adminTestStatus.textContent = "Inserisci un UID Firebase e un indirizzo email validi per l’account di test.";
        adminTestStatus.classList.add("error");
        return;
      }

      await database.ref(`profiles/${studentUid}`).set({
        email: studentEmail,
        role: "student",
        mode: "online",
        active: true,
        groupId: "gruppo-test",
        reachedThroughOrder: 0,
        purchasedThroughOrder: 0
      });
      adminTestStatus.textContent = "Profilo studente di test creato.";
    } catch (error) {
      console.error("Creazione del profilo studente di test non riuscita:", error);
      adminTestStatus.textContent = error?.code === "PERMISSION_DENIED"
        || error?.code === "database/permission-denied"
        ? "Firebase ha negato la scrittura. Verifica che le regole /profiles siano state pubblicate."
        : "Impossibile creare il profilo di test. Riprova.";
      adminTestStatus.classList.add("error");
    } finally {
      createTestProfileButton.disabled = false;
    }
  });

  loginButton.addEventListener("click", async () => {
    showStatus("Accesso Google in corso…");
    setBusy(true);
    try {
      await auth.signInWithPopup(provider);
    } catch (error) {
      const message = error?.code === "auth/popup-closed-by-user"
        ? "Accesso annullato."
        : "Accesso non riuscito. Riprova o contatta l’amministratore.";
      showStatus(message, true);
    } finally {
      setBusy(false);
    }
  });

  logoutButton.addEventListener("click", async () => {
    setBusy(true);
    try {
      await auth.signOut();
      showStatus("Hai effettuato la disconnessione.");
    } catch {
      showStatus("Non è stato possibile uscire. Riprova.", true);
    } finally {
      setBusy(false);
    }
  });

  auth.onAuthStateChanged(async user => {
    const check = ++authStateCheck;
    if (!user) {
      loginButton.hidden = false;
      logoutButton.hidden = true;
      accountPanel.hidden = true;
      accountEmail.textContent = "";
      accessStatus.textContent = "";
      adminTestTools.hidden = true;
      showStatus("Accedi con l’account Google associato al tuo profilo.");
      return;
    }

    loginButton.hidden = true;
    logoutButton.hidden = false;
    accountPanel.hidden = true;
    adminTestTools.hidden = true;
    setBusy(true);
    showStatus("Verifica dell’account e dei permessi…");

    try {
      const token = await user.getIdTokenResult(true);
      const isAdmin = token.claims.admin === true;
      const profileSnapshot = isAdmin
        ? null
        : await database.ref(`profiles/${user.uid}`).once("value");
      const role = window.ParloAccessPolicy.getAuthorizedRole(
        profileSnapshot?.val() || null,
        user.email,
        isAdmin
      );

      if (check !== authStateCheck) return;
      if (!role) {
        await rejectAccount(auth);
        return;
      }

      adminTestTools.hidden = role !== "admin";
      accountEmail.textContent = user.email || "Account Google";
      accessStatus.textContent = `Account verificato · ruolo: ${role}. I materiali saranno disponibili solo dopo l’attivazione dei relativi permessi.`;
      accountPanel.hidden = false;
      showStatus("Account autorizzato.");
    } catch (error) {
      if (check !== authStateCheck) return;
      if (error?.code === "PERMISSION_DENIED" || error?.code === "database/permission-denied") {
        await rejectAccount(auth);
        return;
      }

      accountEmail.textContent = user.email || "Account Google";
      accessStatus.textContent = "Permessi non verificati: per sicurezza non puoi accedere al corso.";
      accountPanel.hidden = false;
      showStatus("Impossibile verificare i permessi. Riprova più tardi.", true);
    } finally {
      if (check === authStateCheck) setBusy(false);
    }
  }, () => {
    showStatus("Impossibile verificare la sessione. Ricarica la pagina.", true);
  });
} catch {
  loginButton.disabled = true;
  showStatus("Servizio di accesso non disponibile. Riprova più tardi.", true);
}
