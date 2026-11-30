import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";

const firebaseConfig = {
apiKey: "AIzaSyAP79P6ouAJkc8eoVSeGJZQ8_BcY-a4YTQ",
    authDomain: "lab-auth-firebase-d1082.firebaseapp.com",
    projectId: "lab-auth-firebase-d1082",
    storageBucket: "lab-auth-firebase-d1082.firebasestorage.app",
    messagingSenderId: "695283973333",
    appId: "1:695283973333:web:6fb172c50210c770c8765c"
  };
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Registro de usuario (registro.html)
const formRegistro = document.getElementById("form-registro");
if (formRegistro) {
  formRegistro.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = document.getElementById("email-registro").value;
    const password = document.getElementById("password-registro").value;

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Usuario registrado correctamente");
      window.location.href = "index.html";
    } catch (error) {
      alert("Error al registrar usuario: " + error.message);
    }
  });
}

// Inicio de sesión (index.html)
const formLogin = document.getElementById("form-login");
if (formLogin) {
  formLogin.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = document.getElementById("email-login").value;
    const password = document.getElementById("password-login").value;

    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Inicio de sesión exitoso");
      window.location.href = "dashboard.html";
    } catch (error) {
      alert("Correo electrónico o contraseña incorrectos");
    }
  });
}

// Protección de página privada (dashboard.html)
const usuarioInfo = document.getElementById("usuario-info");
if (usuarioInfo) {
  onAuthStateChanged(auth, (user) => {
    if (user) {
      usuarioInfo.textContent = "Bienvenido: " + user.email;
    } else {
      window.location.href = "index.html";
    }
  });
}

// Cerrar sesión (dashboard.html)
const btnLogout = document.getElementById("btn-logout");
if (btnLogout) {
  btnLogout.addEventListener("click", async () => {
    try {
      await signOut(auth);
      alert("Sesión cerrada correctamente");
      window.location.href = "index.html";
    } catch (error) {
      alert("Error al cerrar sesión");
    }
  });
}