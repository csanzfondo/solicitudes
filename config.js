// Solicitudes comerciales · configuración
// Este archivo se rellena UNA vez y no se vuelve a sustituir al actualizar index.html.

// 1) Firebase → Configuración del proyecto → Tus apps → Configuración del SDK
export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyD8e3G5gE3PqLkmfnC7P-jmLTAVB_51ncI",
  authDomain: "solicitudes-comerciales.firebaseapp.com",
  projectId: "solicitudes-comerciales",
  storageBucket: "solicitudes-comerciales.firebasestorage.app",
  messagingSenderId: "677849466363",
  appId: "1:677849466363:web:16b6318cc8b656019cb75e"
};

// 2) URL del servicio de correos (Apps Script, termina en /exec). Vacía = sin correos.
export const URL_CORREOS = "https://script.google.com/macros/s/AKfycbxlt1LghkTexd928YxaJ8xG-mE9i9OZWCwjK5Zgky9ENBPAE1fitQNLVLut3XEa9Gka/exec";

// 3) Correo del primer administrador (el mismo que en las reglas de Firestore)
export const ADMIN_INICIAL = "licitaciones@fondomovil.com";
