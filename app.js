/* ============================================================
   PLACEHOLDER — compilare prima del deploy
   ============================================================ */
const MICHELA_WA_NUMBER = '393490702133';
const SATISPAY_LINK     = 'https://web.satispay.com/download/qrcode/S6Y-CON--D4B34623-5743-4050-95B0-21363B08D3D2?';
const PAYPAL_LINK       = 'https://paypal.me/FrancescoB767';
const REVOLUT_LINK      = 'https://revolut.me/mrossini76';
const SONDAGGIO_WA_LINK = 'https://chat.whatsapp.com/B9qXvJEvZL4Cd7Yp6UHx6P?s=cl&p=i&iam=2';

/* ============================================================
   SVG ICONE (inline)
   ============================================================ */
const SVG_WA = `<svg role="img" aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" style="flex-shrink:0"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>`;

/* Per le icone dei servizi di pagamento (Satispay, PayPal, Revolut):
   sostituire il testo nei div .pay-icon con un elemento <img>:
   <img src="satispay.svg" alt="Satispay">
   oppure un SVG inline fornito da te. */

/* ============================================================
   ADMIN
   ============================================================ */
const ADMIN_PASSWORD = 'SecondaC2026';
let isAdmin = false;

function openAdminDialog() {
  document.getElementById('admin-pwd-input').value = '';
  document.getElementById('admin-error').classList.add('hidden');
  document.getElementById('admin-dialog').classList.remove('hidden');
  setTimeout(() => document.getElementById('admin-pwd-input').focus(), 50);
}

function closeAdminDialog() {
  document.getElementById('admin-dialog').classList.add('hidden');
}

function confirmAdminLogin() {
  const pwd = document.getElementById('admin-pwd-input').value;
  if (pwd === ADMIN_PASSWORD) {
    isAdmin = true;
    closeAdminDialog();
    renderItemsList();
  } else {
    document.getElementById('admin-error').classList.remove('hidden');
    document.getElementById('admin-pwd-input').value = '';
    document.getElementById('admin-pwd-input').focus();
  }
}

function logoutAdmin() {
  isAdmin = false;
  renderItemsList();
}

async function deleteBookingRow(bookingId) {
  if (!isAdmin) return;
  if (!confirm('Eliminare questa prenotazione?')) return;
  try {
    await deleteBooking(bookingId);
    await loadBookings();
  } catch (err) {
    alert('Errore durante la cancellazione: ' + (err?.message || String(err)));
  }
}

/* ============================================================
   SCADENZE
   ============================================================ */
const DEADLINE_VIDEO = new Date('2026-11-30T23:59:59');
const DEADLINE_QUOTA = new Date('2026-12-04T23:59:59');

/* ============================================================
   CATALOGO ITEMS (statico)
   ============================================================ */
const ITEMS = [
  // ---- SALATO ----
  { id: 1,  cat: 'Salato',              name: 'Focaccia bianca',                              desc: '2 teglie grandi già tagliate',                                                                                                           max_slots: 1 },
  { id: 2,  cat: 'Salato',              name: 'Pizza rossa',                                   desc: '2 teglie grandi già tagliate',                                                                                                           max_slots: 1 },
  { id: 3,  cat: 'Salato',              name: 'Pizzette da forno',                             desc: 'circa 40 pz',                                                                                                                            max_slots: 2 },
  { id: 4,  cat: 'Salato',              name: 'Panini al latte farciti al prosciutto',         desc: 'circa 40 pz',                                                                                                                            max_slots: 2 },
  { id: 5,  cat: 'Salato',              name: 'Panini al latte farciti formaggio/mortadella',  desc: 'circa 40 pz',                                                                                                                            max_slots: 2 },
  { id: 6,  cat: 'Salato',              name: 'Tramezzini misti',                              desc: 'circa 20 triangolini',                                                                                                                   max_slots: 1 },
  { id: 7,  cat: 'Salato',              name: 'Torta salata',                                  desc: '2 teglie già tagliate a quadrotti',                                                                                                      max_slots: 1 },
  { id: 8,  cat: 'Salato',              name: 'Rustici / sfogliatine salate',                  desc: 'circa 40-50 pz',                                                                                                                         max_slots: 1 },
  { id: 9,  cat: 'Salato',              name: 'Snack secchi',                                  desc: '4-5 pacchi di taralli, grissini o salatini',                                                                                             max_slots: 1 },
  { id: 10, cat: 'Salato',              name: 'Pop-corn e patatine',                           desc: '4-5 buste grandi',                                                                                                                       max_slots: 1 },
  // ---- DOLCE E FRUTTA ----
  { id: 11, cat: 'Dolce e Frutta',      name: 'Torta semplice',                               desc: 'ciambellone o torta allo yogurt, già tagliata',                                                                                          max_slots: 1 },
  { id: 12, cat: 'Dolce e Frutta',      name: 'Torta al cioccolato',                          desc: 'senza creme, già tagliata',                                                                                                              max_slots: 1 },
  { id: 13, cat: 'Dolce e Frutta',      name: 'Crostata alla marmellata',                     desc: '2 crostate già tagliate',                                                                                                                max_slots: 1 },
  { id: 14, cat: 'Dolce e Frutta',      name: 'Panettone',                                    desc: '2 confezioni',                                                                                                                           max_slots: 1 },
  { id: 15, cat: 'Dolce e Frutta',      name: 'Pandoro',                                      desc: '2 confezioni',                                                                                                                           max_slots: 1 },
  { id: 16, cat: 'Dolce e Frutta',      name: 'Frutta fresca pratica',                        desc: '2-3 kg di mandarini o banane',                                                                                                           max_slots: 1 },
  { id: 17, cat: 'Dolce e Frutta',      name: 'Frutta pronta da mangiare (spiedini)',         desc: 'frutta già infilzata su spiedini',                                                                                                       max_slots: 1 },
  // ---- BEVANDE ----
  { id: 18, cat: 'Bevande',             name: 'Acqua naturale',                               desc: '4 casse da 6 bottiglie',                                                                                                                 max_slots: 1 },
  { id: 19, cat: 'Bevande',             name: 'Acqua frizzante',                              desc: '4 casse da 6 bottiglie',                                                                                                                 max_slots: 1 },
  { id: 20, cat: 'Bevande',             name: 'Succhi di frutta brick con cannuccia',         desc: '5 confezioni multiple',                                                                                                                  max_slots: 1 },
  { id: 21, cat: 'Bevande',             name: 'The freddo brick con cannuccia',               desc: '5 confezioni multiple',                                                                                                                  max_slots: 1 },
  { id: 22, cat: 'Bevande',             name: 'Bibite — posto A',                             desc: '5 bottiglie grandi',                                                                                                                     max_slots: 1 },
  { id: 23, cat: 'Bevande',             name: 'Bibite — posto B',                             desc: '5 bottiglie grandi',                                                                                                                     max_slots: 1 },
  { id: 24, cat: 'Bevande',             name: 'Prosecco — posto A',                           desc: '3 bottiglie',                                                                                                                            max_slots: 1 },
  { id: 25, cat: 'Bevande',             name: 'Prosecco — posto B',                           desc: '3 bottiglie',                                                                                                                            max_slots: 1 },
  { id: 26, cat: 'Bevande',             name: 'Prosecco — posto C',                           desc: '3 bottiglie',                                                                                                                            max_slots: 1 },
  // ---- TAVOLA E LOGISTICA ----
  { id: 27, cat: 'Tavola e Logistica',  name: 'Set tavola completo',                          desc: '100 piatti + 100 bicchieri + 200 tovaglioli + 3 pacchi salviette umidificate + 2 rotoli tovaglie di carta + 2 pennarelli per i nomi + sacchi spazzatura', max_slots: 1 },
  { id: 28, cat: 'Tavola e Logistica',  name: 'Snack confezionati per allergie/intolleranze', desc: 'Dedicati a bimbi con allergie o intolleranze — segnalare specifica allergia',                                                            max_slots: 1 },
];

/* ============================================================
   UTILITÀ
   ============================================================ */
function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function pad(n) { return String(n).padStart(2, '0'); }

function remainingFrom(deadline) {
  const diff = deadline - Date.now();
  if (diff <= 0) return null;
  return {
    days:         Math.floor(diff / 86400000),
    hours:        Math.floor((diff % 86400000) / 3600000),
    minutes:      Math.floor((diff % 3600000)  / 60000),
    seconds:      Math.floor((diff % 60000)    / 1000),
    totalSeconds: diff / 1000,
  };
}

/* ============================================================
   CARD 1 — COUNTDOWN BENTO (aggiornato ogni secondo)
   ============================================================ */
function updateCard1() {
  const dEl    = document.getElementById('ccd-d');
  const hEl    = document.getElementById('ccd-h');
  const mEl    = document.getElementById('ccd-m');
  const descEl = document.getElementById('card1-desc');
  if (!dEl) return;

  const rem = remainingFrom(DEADLINE_VIDEO);

  if (!rem) {
    const container = document.getElementById('card-countdown');
    if (container) container.innerHTML = '<p class="card-countdown-expired">Grazie a tutti!</p>';
    if (descEl) descEl.textContent = 'Scadenza passata';
    return;
  }

  dEl.textContent = rem.days;
  hEl.textContent = pad(rem.hours);
  mEl.textContent = pad(rem.minutes);

  const urgent = rem.totalSeconds < 3600;
  [dEl, hEl, mEl].forEach(el => el.classList.toggle('ccd-num--urgent', urgent));
}

/* ============================================================
   SISTEMA MODALE
   ============================================================ */
let countdownTimer   = null;
let bookingPollTimer = null;

function openModal(type) {
  if (type === 'presepe') {
    if (SONDAGGIO_WA_LINK && !SONDAGGIO_WA_LINK.startsWith('__')) {
      window.open(SONDAGGIO_WA_LINK, '_blank', 'noopener,noreferrer');
    }
    return;
  }

  const overlay = document.getElementById('modal-overlay');
  const content = document.getElementById('modal-content');

  stopTimers();
  content.innerHTML = buildModalContent(type);
  overlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  if (type === 'video')   startModalCountdown();
  if (type === 'portare') loadBookings();
}

function closeModal() {
  document.getElementById('modal-overlay').classList.add('hidden');
  closeBookingDialog();
  document.body.style.overflow = '';
  stopTimers();
}

function stopTimers() {
  if (countdownTimer)   { clearInterval(countdownTimer);   countdownTimer   = null; }
  if (bookingPollTimer) { clearInterval(bookingPollTimer); bookingPollTimer = null; }
}

function buildModalContent(type) {
  switch (type) {
    case 'video':   return renderVideoModal();
    case 'quota':   return renderQuotaModal();
    case 'portare': return renderPortareModal();
    case 'presepe': return renderPresepeModal();
    default: return '';
  }
}

/* ============================================================
   MODAL VIDEO AUGURI
   ============================================================ */
function renderVideoModal() {
  const rem = remainingFrom(DEADLINE_VIDEO);

  const countdownHtml = rem
    ? `<div class="modal-countdown" id="modal-countdown">
        <div class="mcd-unit" id="mcd-d"><span class="mcd-num" id="mcd-nd">${rem.days}</span><span class="mcd-lbl">Giorni</span></div>
        <div class="mcd-unit" id="mcd-h"><span class="mcd-num" id="mcd-nh">${pad(rem.hours)}</span><span class="mcd-lbl">Ore</span></div>
        <div class="mcd-unit" id="mcd-m"><span class="mcd-num" id="mcd-nm">${pad(rem.minutes)}</span><span class="mcd-lbl">Minuti</span></div>
        <div class="mcd-unit" id="mcd-s"><span class="mcd-num" id="mcd-ns">${pad(rem.seconds)}</span><span class="mcd-lbl">Secondi</span></div>
       </div>`
    : `<div class="modal-expired">Grazie a tutti per aver partecipato!</div>`;

  return `
    <h2 class="modal-title">Video Auguri di Natale</h2>
    <p class="modal-sub">Scadenza: <strong>30 novembre 2026</strong></p>

    ${countdownHtml}

    <span class="section-label">Come fare il video</span>
    <ul class="steps-list">
      <li>
        <span class="step-n">1</span>
        <span>Registra un video di massimo <strong>5 secondi</strong>, <strong>formato verticale</strong></span>
      </li>
      <li>
        <span class="step-n">2</span>
        <span>Il bambino/a puo dire liberamente: <em>"Buon Natale maestre!", "Tanti auguri!" o "Buone feste!"</em></span>
      </li>
      <li>
        <span class="step-n">3</span>
        <span>Abbigliamento natalizio consigliato: cappellino di Babbo Natale, maglione natalizio o qualsiasi gadget a tema</span>
      </li>
    </ul>
    <div class="note-box">
      <strong>Privacy garantita:</strong> i video non verranno caricati su nessuna piattaforma.
      Il montaggio e artigianale, senza AI applicata alle immagini dei bambini.
    </div>

    <span class="section-label">Dove inviare</span>
    <p style="font-size:0.88rem;margin-bottom:10px;">Invia il video a <strong>Michela Rossini</strong> su WhatsApp:</p>
    <a href="https://wa.me/${MICHELA_WA_NUMBER}" class="btn btn-wa btn-full" target="_blank" rel="noopener noreferrer">
      ${SVG_WA} Scrivi a Michela su WhatsApp
    </a>
  `;
}

function startModalCountdown() {
  countdownTimer = setInterval(() => {
    const rem  = remainingFrom(DEADLINE_VIDEO);
    const ndEl = document.getElementById('mcd-nd');
    if (!ndEl) { clearInterval(countdownTimer); return; }

    if (!rem) {
      const c = document.getElementById('modal-countdown');
      if (c) c.outerHTML = '<div class="modal-expired">Grazie a tutti per aver partecipato!</div>';
      clearInterval(countdownTimer);
      return;
    }

    const urgent = rem.totalSeconds < 3600;
    document.getElementById('mcd-nd').textContent = rem.days;
    document.getElementById('mcd-nh').textContent = pad(rem.hours);
    document.getElementById('mcd-nm').textContent = pad(rem.minutes);
    document.getElementById('mcd-ns').textContent = pad(rem.seconds);

    ['d','h','m','s'].forEach(id => {
      const u = document.getElementById('mcd-' + id);
      if (u) u.classList.toggle('mcd-unit--urgent', urgent);
    });
  }, 1000);
}

/* ============================================================
   MODAL QUOTA FESTA
   ============================================================ */
function renderQuotaModal() {
  return `
    <h2 class="modal-title">Quota Festa di Natale</h2>

    <div class="stats-row">
      <div class="stat-box stat-box--r">
        <span class="stat-val">€20</span>
        <span class="stat-lbl">quota a famiglia</span>
      </div>
      <div class="stat-box stat-box--g">
        <span class="stat-val stat-val--date">4 Dicembre</span>
        <span class="stat-lbl">scadenza pagamento</span>
      </div>
      <div class="stat-box stat-box--v">
        <span class="stat-val stat-val--date">12 Dicembre</span>
        <span class="stat-lbl">data della festa</span>
      </div>
    </div>

    <span class="section-label">Come pagare</span>
    <div class="pay-rows">
      <a class="pay-row" href="${SATISPAY_LINK}" target="_blank" rel="noopener noreferrer">
        <div class="pay-icon"><img src="icons/iconSatispay.png" alt="Satispay"></div>
        <div>
          <div class="pay-name">Satispay</div>
          <div class="pay-detail">Tocca per aprire Satispay</div>
        </div>
        <span class="pay-arr">→</span>
      </a>
      <a class="pay-row" href="${PAYPAL_LINK}" target="_blank" rel="noopener noreferrer">
        <div class="pay-icon"><img src="icons/iconPayPal.png" alt="PayPal"></div>
        <div>
          <div class="pay-name">PayPal</div>
          <div class="pay-detail">Tocca per aprire PayPal</div>
        </div>
        <span class="pay-arr">→</span>
      </a>
      <a class="pay-row" href="${REVOLUT_LINK}" target="_blank" rel="noopener noreferrer">
        <div class="pay-icon"><img src="icons/iconRevolut.webp" alt="Revolut"></div>
        <div>
          <div class="pay-name">Revolut</div>
          <div class="pay-detail">Accetta anche carta senza registrazione</div>
        </div>
        <span class="pay-arr">→</span>
      </a>
      <div class="pay-row">
        <div class="pay-icon"><img src="icons/iconCash.png" alt="Contanti"></div>
        <div>
          <div class="pay-name">Contanti</div>
          <div class="pay-detail">Busta chiusa con il nome a <strong>Giorgia</strong> a scuola</div>
        </div>
      </div>
    </div>
  `;
}

/* ============================================================
   MODAL COSA PORTARE
   ============================================================ */
let currentBookings = {};

function renderPortareModal() {
  return `
    <h2 class="modal-title">Cosa Portare alla Festa</h2>
    <p class="modal-sub">Festa: <strong>12 dicembre 2026</strong></p>

    <div class="allergy-banner">
      <strong>Importante:</strong> portate tutto gia tagliato a quadrotti/porzionato, pronto da mangiare con le mani.
      Chi cucina in casa metta un bigliettino con gli ingredienti principali
      <em>(segnalare frutta a guscio, latticini, uova)</em>.
    </div>

    <div id="items-list">
      <div class="list-loading">Caricamento prenotazioni…</div>
    </div>

    <div class="list-footer">
      Per modificare una prenotazione gia effettuata contatta <strong>Le rappresentanti</strong>.
    </div>
  `;
}

async function loadBookings() {
  try {
    const rows = await fetchAllBookings();
    currentBookings = {};
    rows.forEach(r => {
      if (!currentBookings[r.item_id]) currentBookings[r.item_id] = [];
      currentBookings[r.item_id].push({ slot: r.slot, family: r.family_name, id: r.id });
    });
  } catch (err) {
    currentBookings = {};
    const listEl = document.getElementById('items-list');
    if (listEl) {
      const banner = document.createElement('div');
      banner.style.cssText = 'font-size:0.78rem;color:var(--red);background:var(--red-bg);padding:8px 12px;border-radius:8px;margin-bottom:12px;';
      const detail = err?.message || err?.code || (typeof err === 'string' ? err : JSON.stringify(err));
      banner.textContent = `Attenzione: impossibile caricare le prenotazioni (${detail || 'errore sconosciuto'}). La lista è visibile ma lo stato potrebbe non essere aggiornato.`;
      listEl.prepend(banner);
    }
  }
  renderItemsList();

  if (bookingPollTimer) clearInterval(bookingPollTimer);
  bookingPollTimer = setInterval(loadBookings, 30000);
}

function renderItemsList() {
  const listEl = document.getElementById('items-list');
  if (!listEl) return;

  const categories = [...new Set(ITEMS.map(i => i.cat))];
  let html = '';

  categories.forEach(cat => {
    html += `<div class="cat-header">${esc(cat)}</div>`;
    ITEMS.filter(i => i.cat === cat).forEach(item => {
      const booked      = currentBookings[item.id] || [];
      const totalBooked = booked.length;
      const isFull      = totalBooked >= item.max_slots;

      const bookedHtml = booked.map(b =>
        `<div class="item-booked">
          <span>+ Famiglia ${esc(b.family)}</span>
          ${isAdmin ? `<button class="btn-del" onclick="deleteBookingRow(${b.id})" title="Elimina prenotazione">×</button>` : ''}
        </div>`
      ).join('');

      let actionHtml;
      if (isFull) {
        actionHtml = `<span class="item-full-txt">Completo</span>`;
      } else {
        const free  = item.max_slots - totalBooked;
        const label = item.max_slots > 1 ? `Prenota (${free})` : 'Prenota';
        actionHtml  = `<button class="btn-prenota" onclick="openBookingDialog(${item.id})">${label}</button>`;
      }

      html += `
        <div class="item-row" id="item-row-${item.id}">
          <span class="item-num">#${item.id}</span>
          <div class="item-info">
            <div class="item-name">${esc(item.name)}</div>
            <div class="item-desc">${esc(item.desc)}</div>
            ${bookedHtml}
          </div>
          <div class="item-action">${actionHtml}</div>
        </div>`;
    });
  });

  html += `
    <div class="admin-footer">
      <button class="admin-link${isAdmin ? ' admin-active' : ''}" onclick="${isAdmin ? 'logoutAdmin()' : 'openAdminDialog()'}">
        ${isAdmin ? 'Esci da modalità admin' : 'Accesso rappresentanti'}
      </button>
    </div>`;

  listEl.innerHTML = html;
}

/* ============================================================
   BOOKING DIALOG
   ============================================================ */
let currentBookingItemId = null;

function openBookingDialog(itemId) {
  currentBookingItemId = itemId;
  const item = ITEMS.find(i => i.id === itemId);
  document.getElementById('booking-item-name').textContent = item ? item.name : '';
  document.getElementById('booking-name-input').value = '';
  document.getElementById('booking-error').classList.add('hidden');
  const btn = document.getElementById('booking-confirm');
  btn.disabled    = false;
  btn.textContent = 'Conferma';
  document.getElementById('booking-dialog').classList.remove('hidden');
  setTimeout(() => document.getElementById('booking-name-input').focus(), 50);
}

function closeBookingDialog() {
  document.getElementById('booking-dialog').classList.add('hidden');
  currentBookingItemId = null;
}

async function confirmBooking() {
  const input   = document.getElementById('booking-name-input');
  const errorEl = document.getElementById('booking-error');
  const btn     = document.getElementById('booking-confirm');
  const name    = input.value.trim();

  errorEl.classList.add('hidden');

  if (!name) {
    errorEl.textContent = 'Inserisci il tuo cognome prima di confermare.';
    errorEl.classList.remove('hidden');
    input.focus();
    return;
  }

  btn.disabled    = true;
  btn.textContent = 'In corso…';

  const item = ITEMS.find(i => i.id === currentBookingItemId);

  try {
    const result = await bookItem(currentBookingItemId, name, item ? item.max_slots : 1);
    if (result.success) {
      closeBookingDialog();
      await loadBookings();
    } else {
      errorEl.textContent = 'Spiacente, questo posto e stato appena prenotato da un\'altra famiglia. La lista e stata aggiornata.';
      errorEl.classList.remove('hidden');
      btn.disabled    = false;
      btn.textContent = 'Conferma';
      await loadBookings();
    }
  } catch (err) {
    const detail = err?.message || err?.code || (typeof err === 'string' ? err : JSON.stringify(err));
    errorEl.textContent = `Errore: ${detail || 'sconosciuto'}`;
    errorEl.classList.remove('hidden');
    btn.disabled    = false;
    btn.textContent = 'Conferma';
  }
}

/* ============================================================
   MODAL PRESEPE VIVENTE
   ============================================================ */
function renderPresepeModal() {
  return `
    <h2 class="modal-title">Presepe Vivente</h2>

    <div class="presepe-num">19</div>
    <p class="presepe-month">Dicembre 2026</p>

    <p style="font-size:0.9rem;line-height:1.65;margin-bottom:1.4rem;">
      Alcuni turni del Presepe Vivente sono ancora <strong>poco coperti</strong>.
      Se non lo hai ancora fatto, rispondi al sondaggio nel gruppo WhatsApp per confermare la tua disponibilita!
    </p>

    <a href="${SONDAGGIO_WA_LINK}" class="btn btn-wa btn-full" target="_blank" rel="noopener noreferrer">
      ${SVG_WA} Rispondi al sondaggio WhatsApp
    </a>
  `;
}

/* ============================================================
   INIZIALIZZAZIONE
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.card').forEach(card => {
    const type = card.dataset.modal;
    card.addEventListener('click', () => openModal(type));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(type); }
    });
  });

  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-overlay').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });

  document.getElementById('admin-cancel').addEventListener('click', closeAdminDialog);
  document.getElementById('admin-confirm').addEventListener('click', confirmAdminLogin);
  document.getElementById('admin-pwd-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') confirmAdminLogin();
  });

  document.getElementById('booking-cancel').addEventListener('click', closeBookingDialog);
  document.getElementById('booking-confirm').addEventListener('click', confirmBooking);
  document.getElementById('booking-name-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') confirmBooking();
  });

  updateCard1();
  setInterval(updateCard1, 1000);
});
