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

const textsList = document.getElementById('textsList');
const newTextInput = document.getElementById('newText');
const addBtn = document.getElementById('addBtn');
const saveBtn = document.getElementById('saveBtn');
const resetBtn = document.getElementById('resetBtn');
const status = document.getElementById('status');

let texts = [];

function renderList() {
  textsList.innerHTML = '';
  texts.forEach((text, i) => {
    const li = document.createElement('li');

    const input = document.createElement('input');
    input.type = 'text';
    input.value = text;
    input.dataset.index = i;

    const btn = document.createElement('button');
    btn.className = 'btn-remove';
    btn.dataset.index = i;
    btn.title = 'Supprimer';
    btn.textContent = '✕';
    btn.addEventListener('click', () => {
      texts.splice(i, 1);
      renderList();
    });

    li.appendChild(input);
    li.appendChild(btn);
    textsList.appendChild(li);
  });
}

function getTextsFromDOM() {
  return Array.from(textsList.querySelectorAll('input[type="text"]'))
    .map(input => input.value)
    .filter(t => t.trim() !== '');
}

// Load saved texts
browser.storage.local.get({ texts: DEFAULT_TEXTS }).then(({ texts: saved }) => {
  texts = [...saved];
  renderList();
}).catch(() => {
  texts = [...DEFAULT_TEXTS];
  renderList();
});

addBtn.addEventListener('click', () => {
  const val = newTextInput.value.trim();
  if (val) {
    texts = getTextsFromDOM();
    texts.push(val);
    renderList();
    newTextInput.value = '';
    newTextInput.focus();
  }
});

newTextInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addBtn.click();
});

saveBtn.addEventListener('click', () => {
  const filtered = getTextsFromDOM();
  browser.storage.local.set({ texts: filtered }).then(() => {
    texts = filtered;
    status.textContent = '✓ Paramètres sauvegardés !';
    status.style.color = '#2ecc71';
    setTimeout(() => { status.textContent = ''; }, 2500);
  }).catch((err) => {
    status.textContent = '✗ Erreur : ' + (err.message || err);
    status.style.color = '#e94560';
  });
});

resetBtn.addEventListener('click', () => {
  if (confirm('Restaurer les textes par défaut ?')) {
    texts = [...DEFAULT_TEXTS];
    renderList();
  }
});
