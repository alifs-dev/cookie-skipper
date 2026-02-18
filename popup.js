const DEFAULT_TEXTS = [
  "Continuer sans accepter",
  "Tout refuser",
  "Refuser tout",
  "Refuser",
  "Refuse all",
  "Reject all",
  "Continue without accepting",
  "Ne pas accepter",
  "Passer",
  "Non merci"
];

const toggle = document.getElementById('enabledToggle');
const countInfo = document.getElementById('countInfo');

browser.storage.local.get({ texts: DEFAULT_TEXTS, enabled: true }).then(({ texts, enabled }) => {
  toggle.checked = enabled;

  // Remplace innerHTML par des noeuds DOM sûrs
  const span = document.createElement('span');
  span.textContent = texts.length;
  countInfo.textContent = '';
  countInfo.appendChild(span);
  countInfo.appendChild(document.createTextNode(' texte(s) configuré(s)'));
});

toggle.addEventListener('change', () => {
  browser.storage.local.set({ enabled: toggle.checked });
});
