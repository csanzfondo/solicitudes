# Solicitudes comerciales

App web instalable (PWA) para registrar y seguir las solicitudes de herramientas, servicios y mantenimiento del equipo comercial.

- **Web:** GitHub Pages (`index.html` de un solo archivo).
- **Datos y acceso:** Firebase (Authentication + Firestore), plan gratuito Spark.
- **Correos automáticos y resumen semanal:** Apps Script (`servicio-correos/`), que no se sube a GitHub Pages.

## Archivos

| Archivo | Para qué |
| --- | --- |
| `index.html` | La aplicación. Arriba del script están `FIREBASE_CONFIG`, `URL_CORREOS` y `ADMIN_INICIAL`. |
| `manifest.webmanifest`, `sw.js`, iconos | Instalación en el móvil sin barra del navegador. |
| `firestore.rules` | Reglas de seguridad para pegar en Firebase. |
| `servicio-correos/` | Código del servicio de correos para Apps Script. |

Para publicar cambios: sube el archivo modificado al repositorio. El service worker carga siempre la última versión cuando hay conexión.
