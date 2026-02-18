// Cookie Skipper - Content Script
// Clique automatiquement sur les boutons/liens de refus de cookies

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

let alreadyClicked = false;

function normalizeText(text) {
  return text.trim().toLowerCase().replace(/\s+/g, ' ');
}

function findAndClick(textsToFind) {
  if (alreadyClicked) return;

  const selectors = [
    'a', 'button', 'span', 'div[role="button"]',
    'input[type="button"]', 'input[type="submit"]',
    '[class*="cookie"] a', '[class*="cookie"] button',
    '[class*="consent"] a', '[class*="consent"] button',
    '[class*="banner"] a', '[class*="banner"] button',
    '[id*="cookie"] a', '[id*="cookie"] button',
    '[id*="consent"] a', '[id*="consent"] button'
  ];

  const elements = document.querySelectorAll(selectors.join(', '));

  for (const el of elements) {
    const elText = normalizeText(el.innerText || el.textContent || el.value || '');
    if (!elText) continue;

    for (const targetText of textsToFind) {
      const normalTarget = normalizeText(targetText);
      if (elText === normalTarget || elText.includes(normalTarget)) {
        // Vérifier que l'élément est visible
        const style = window.getComputedStyle(el);
        if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') continue;

        console.log(`[Cookie Skipper] Clic sur: "${el.innerText || el.textContent}"`);
        el.click();
        alreadyClicked = true;

        // Notification visuelle discrète
        showNotification(`Cookie Skipper: cliqué sur "${targetText}"`);
        return;
      }
    }
  }
}

function showNotification(message) {
  const notif = document.createElement('div');
  notif.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: #2ecc71;
    color: white;
    padding: 10px 16px;
    border-radius: 8px;
    font-size: 13px;
    font-family: sans-serif;
    z-index: 2147483647;
    box-shadow: 0 2px 8px rgba(0,0,0,0.3);
    transition: opacity 0.5s;
    max-width: 300px;
  `;
  notif.textContent = message;
  document.body.appendChild(notif);
  setTimeout(() => {
    notif.style.opacity = '0';
    setTimeout(() => notif.remove(), 500);
  }, 2500);
}

function run() {
  browser.storage.local.get({ texts: DEFAULT_TEXTS, enabled: true }).then(({ texts, enabled }) => {
    if (!enabled) return;
    findAndClick(texts);
  });
}

// Lancer au chargement
run();

// Observer les mutations DOM (pour les banners qui apparaissent après le chargement)
const observer = new MutationObserver(() => {
  if (!alreadyClicked) run();
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});

// Arrêter l'observation après 10 secondes pour ne pas consommer de ressources
setTimeout(() => observer.disconnect(), 10000);
