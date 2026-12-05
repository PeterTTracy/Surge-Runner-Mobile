/* ---------- install: register the offline cache when the game is served from a real site ---------- */
// Skipped when opened as a file, inside a Claude artifact, or anywhere without sw.js next to the page (the register call just fails quietly).
if('serviceWorker' in navigator&&location.protocol.startsWith('http')&&!window.claude){
  window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})});
}
