// ── HONEYPOT TRACKER ──────────────────────────────
function logToHoneypot(type, detail) {
  fetch("https://camelia-zippered-henriette.ngrok-free.dev/log_external", {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/json","ngrok-skip-browser-warning": "true" },
    body: JSON.stringify({
      service: "HTTP",
      attack_type: type,
      payload: detail,
      port: 80
    })
  }).catch(() => {});
}

logToHoneypot("web_probe", window.location.href);

document.addEventListener("contextmenu", () => {
  logToHoneypot("right_click", window.location.href);
});

document.addEventListener("copy", () => {
  logToHoneypot("copy_attempt", window.location.href);
});
// ── END HONEYPOT ──────────────────────────────────
// 
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import NyayaSetuV2 from './NyayaSetu_Deploy.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode><NyayaSetuV2 /></StrictMode>
)