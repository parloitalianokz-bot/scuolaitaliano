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

function showStatus(message, isError = false) {
  statusMessage.textContent = message;
  statusMessage.classList.toggle("error", isError);
}

function setBusy(isBusy) {
  loginButton.disabled = isBusy;
  logoutButton.disabled = isBusy;
}

try {
  firebase.initializeApp(firebaseConfig);
  const auth = firebase.auth();
  const provider = new firebase.auth.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });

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

  auth.onAuthStateChanged(user => {
    const signedIn = Boolean(user);
    loginButton.hidden = signedIn;
    logoutButton.hidden = !signedIn;
    accountPanel.hidden = !signedIn;

    if (user) {
      accountEmail.textContent = user.email || "Account Google";
      accessStatus.textContent = "Autenticazione completata. I materiali restano bloccati finché un amministratore non assegna e verifica i tuoi permessi.";
      showStatus("Identità Google verificata.");
    } else {
      accountEmail.textContent = "";
      accessStatus.textContent = "";
      showStatus("Accedi con l’account Google associato al tuo profilo.");
    }
  }, () => {
    showStatus("Impossibile verificare la sessione. Ricarica la pagina.", true);
  });
} catch {
  loginButton.disabled = true;
  showStatus("Servizio di accesso non disponibile. Riprova più tardi.", true);
}
