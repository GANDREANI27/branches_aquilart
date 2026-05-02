// ─────────────────────────────────────────────
// CONFIG
// ─────────────────────────────────────────────
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzI9o5OyGbVcsj7yQjnNnsCoTta3jN_ZaabJNlYmwQm1kkdZqvApGUJT6gF79eVaOG_/exec';

// ─────────────────────────────────────────────
// DONNÉES BRANCHES
// ─────────────────────────────────────────────
const BRANCHES = [
  {
    id: 'concert',
    name: 'Branche Concert',
    desc: "Organisation d'événements musicaux, concerts live et showcases sur le campus IESEG.",
    color: '#c8402a',
    collab: null,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
      <path d="M9 18V5l12-2v13"/>
      <circle cx="6" cy="18" r="3"/>
      <circle cx="18" cy="16" r="3"/>
    </svg>`,
    tagIcon: `<svg viewBox="0 0 24 24"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`
  },
  {
    id: 'bpm',
    name: 'Branche BPM',
    desc: 'DJ sets, mix et production musicale. Pour tous les passionnés de la scène électronique.',
    color: '#6b3db5',
    collab: null,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="3"/>
      <circle cx="12" cy="12" r="9"/>
      <line x1="3" y1="12" x2="7" y2="12"/>
      <line x1="17" y1="12" x2="21" y2="12"/>
      <line x1="12" y1="3" x2="12" y2="7"/>
      <line x1="12" y1="17" x2="12" y2="21"/>
    </svg>`,
    tagIcon: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="9"/></svg>`
  },
  {
    id: 'dessin',
    name: 'Branche Dessin',
    desc: "Illustration, peinture et arts visuels. Ateliers créatifs et expositions tout au long de l'année.",
    color: '#d97820',
    collab: null,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 19l7-7 3 3-7 7-3-3z"/>
      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>
      <path d="M2 2l7.586 7.586"/>
      <circle cx="11" cy="11" r="2"/>
    </svg>`,
    tagIcon: `<svg viewBox="0 0 24 24"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/></svg>`
  },
  {
    id: 'cinema',
    name: 'Branche Cinéma',
    desc: "Tournage, montage, réalisation de courts-métrages et ciné-clubs. Le 7e art au cœur de l'IESEG.",
    color: '#1a6eb5',
    collab: null,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/>
      <line x1="7" y1="2" x2="7" y2="22"/>
      <line x1="17" y1="2" x2="17" y2="22"/>
      <line x1="2" y1="12" x2="22" y2="12"/>
      <line x1="2" y1="7" x2="7" y2="7"/>
      <line x1="2" y1="17" x2="7" y2="17"/>
      <line x1="17" y1="17" x2="22" y2="17"/>
      <line x1="17" y1="7" x2="22" y2="7"/>
    </svg>`,
    tagIcon: `<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="2"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/></svg>`
  },
  {
    id: 'photo',
    name: 'Branche Photographie',
    desc: "Photographie artistique, reportages et expositions. En collaboration avec l'association REC.",
    color: '#1d7a5f',
    collab: 'En collab avec REC',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
      <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/>
      <circle cx="12" cy="13" r="4"/>
    </svg>`,
    tagIcon: `<svg viewBox="0 0 24 24"><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/></svg>`
  },
  {
    id: 'danse',
    name: 'Branche Danse',
    desc: 'Tous styles de danse, chorégraphies et spectacles. En partenariat avec IESEG Danse.',
    color: '#b5375e',
    collab: 'En collab avec IESEG Danse',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="4" r="1.5"/>
      <path d="M9 8l-2 5h10L15 8"/>
      <path d="M9 13l-1 6h2l2-4 2 4h2l-1-6"/>
      <path d="M8.5 8.5c-.5-1-1-2-1-3"/>
      <path d="M15.5 8.5c.5-1 1-2 1-3"/>
    </svg>`,
    tagIcon: `<svg viewBox="0 0 24 24"><circle cx="12" cy="4" r="1.5"/><path d="M9 8l-2 5h10L15 8"/><path d="M9 13l-1 6h2l2-4 2 4h2l-1-6"/></svg>`
  }
];

// ─────────────────────────────────────────────
// STATE
// ─────────────────────────────────────────────
let currentBranch = null;

// ─────────────────────────────────────────────
// RENDER CARDS
// ─────────────────────────────────────────────
function renderCards() {
  const grid = document.getElementById('branches-grid');
  grid.innerHTML = BRANCHES.map(b => `
    <div class="branch-card" style="--card-color:${b.color}" data-id="${b.id}" role="button" tabindex="0">
      <div class="card-top">
        <div class="card-icon" style="background:${b.color}18; color:${b.color}">
          ${b.icon}
        </div>
        <div class="card-arrow">
          <svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </div>
      </div>
      <div class="branch-name">${b.name}</div>
      <div class="branch-desc">${b.desc}</div>
      ${b.collab ? `
        <div class="branch-collab">
          <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
          ${b.collab}
        </div>
      ` : ''}
    </div>
  `).join('');

  grid.querySelectorAll('.branch-card').forEach(card => {
    card.addEventListener('click', () => openModal(card.dataset.id));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') openModal(card.dataset.id);
    });
  });
}

// ─────────────────────────────────────────────
// MODAL
// ─────────────────────────────────────────────
function openModal(id) {
  currentBranch = BRANCHES.find(b => b.id === id);
  if (!currentBranch) return;

  const tagEl = document.getElementById('modal-tag');
  tagEl.innerHTML = currentBranch.tagIcon + ' ' + currentBranch.name;
  tagEl.style.background = currentBranch.color + '18';
  tagEl.style.color = currentBranch.color;
  tagEl.querySelector('svg').style.stroke = currentBranch.color;

  document.getElementById('modal-title').textContent = 'Rejoindre la ' + currentBranch.name;
  document.getElementById('modal').style.setProperty('--focus-color', currentBranch.color);
  document.getElementById('btn-submit').style.background = currentBranch.color;

  ['f-prenom', 'f-nom', 'f-messenger', 'f-email'].forEach(fid => {
    const el = document.getElementById(fid);
    el.value = '';
    el.classList.remove('error');
  });

  document.getElementById('error-banner').classList.remove('active');
  document.getElementById('form-screen').style.display = 'block';
  document.getElementById('success-screen').classList.remove('active');
  document.getElementById('modal-overlay').classList.add('active');
  document.body.style.overflow = 'hidden';

  setTimeout(() => document.getElementById('f-prenom').focus(), 100);
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('active');
  document.body.style.overflow = '';
  currentBranch = null;
}

// ─────────────────────────────────────────────
// FORM
// ─────────────────────────────────────────────
function setLoading(on) {
  const btn     = document.getElementById('btn-submit');
  const txt     = document.getElementById('btn-text');
  const spinner = document.getElementById('spinner');
  const icon    = document.getElementById('btn-icon');

  btn.disabled         = on;
  txt.textContent      = on ? 'Envoi...' : "S'inscrire";
  spinner.style.display = on ? 'block' : 'none';
  icon.style.display    = on ? 'none'  : 'block';
}

function validate() {
  let ok = true;

  ['f-prenom', 'f-nom', 'f-messenger'].forEach(fid => {
    const el = document.getElementById(fid);
    if (!el.value.trim()) {
      el.classList.add('error');
      ok = false;
    } else {
      el.classList.remove('error');
    }
  });

  const emailEl = document.getElementById('f-email');
  if (!/^[^\s@]+@ieseg\.fr$/i.test(emailEl.value.trim())) {
    emailEl.classList.add('error');
    ok = false;
  } else {
    emailEl.classList.remove('error');
  }

  return ok;
}

async function submitForm() {
  if (!validate()) return;

  document.getElementById('error-banner').classList.remove('active');
  setLoading(true);

  const payload = {
    branche:   currentBranch.name,
    prenom:    document.getElementById('f-prenom').value.trim(),
    nom:       document.getElementById('f-nom').value.trim(),
    messenger: document.getElementById('f-messenger').value.trim(),
    email:     document.getElementById('f-email').value.trim(),
    date:      new Date().toLocaleDateString('fr-FR'),
    heure:     new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
  };

  try {
    await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    setLoading(false);
    document.getElementById('success-branch').textContent = currentBranch.name;
    document.getElementById('form-screen').style.display = 'none';
    document.getElementById('success-screen').classList.add('active');

  } catch (err) {
    setLoading(false);
    document.getElementById('error-banner-text').textContent =
      "Impossible d'envoyer l'inscription. Vérifie ta connexion et réessaie.";
    document.getElementById('error-banner').classList.add('active');
  }
}

// ─────────────────────────────────────────────
// EVENTS
// ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderCards();

  document.getElementById('modal-close-btn').addEventListener('click', closeModal);
  document.getElementById('btn-done').addEventListener('click', closeModal);
  document.getElementById('btn-submit').addEventListener('click', submitForm);

  document.getElementById('modal-overlay').addEventListener('click', e => {
    if (e.target === document.getElementById('modal-overlay')) closeModal();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
});
