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
const DEADLINE_VIDEO = new Date('2026-12-02T23:59:59');
const DEADLINE_QUOTA = new Date('2026-12-04T23:59:59');

/* ============================================================
   CATALOGO ITEMS (statico)
   ============================================================ */
const ITEMS = [
  // ---- SALATO ----
  { id: 1,  cat: 'Salato',             name: 'Focaccia bianca',                                   desc: '2 teglie grandi già tagliate',                                                                                                                           max_quantity: 2,  block_size: 1,  unit: 'teglia',      unit_plural: 'teglie'      },
  { id: 2,  cat: 'Salato',             name: 'Pizza rossa',                                       desc: '2 teglie grandi già tagliate',                                                                                                                           max_quantity: 2,  block_size: 1,  unit: 'teglia',      unit_plural: 'teglie'      },
  { id: 3,  cat: 'Salato',             name: 'Pizzette da forno',                                 desc: 'circa 40 pz',                                                                                                                                            max_quantity: 40, block_size: 20, unit: 'pz',          unit_plural: 'pz'          },
  { id: 4,  cat: 'Salato',             name: 'Panini al latte farciti al prosciutto',             desc: 'circa 40 pz',                                                                                                                                            max_quantity: 40, block_size: 20, unit: 'pz',          unit_plural: 'pz'          },
  { id: 5,  cat: 'Salato',             name: 'Panini al latte farciti es. formaggio/mortadella',  desc: 'circa 40 pz',                                                                                                                                            max_quantity: 40, block_size: 20, unit: 'pz',          unit_plural: 'pz'          },
  { id: 6,  cat: 'Salato',             name: 'Tramezzini misti',                                  desc: 'circa 20 triangolini',                                                                                                                                   max_quantity: 20, block_size: 20, unit: 'triangolino', unit_plural: 'triangolini' },
  { id: 7,  cat: 'Salato',             name: 'Torta salata',                                      desc: '2 teglie già tagliate a quadrotti',                                                                                                                      max_quantity: 2,  block_size: 1,  unit: 'teglia',      unit_plural: 'teglie'      },
  { id: 8,  cat: 'Salato',             name: 'Rustici / sfogliatine salate',                      desc: 'circa 40 pz',                                                                                                                                            max_quantity: 40, block_size: 20, unit: 'pz',          unit_plural: 'pz'          },
  { id: 9,  cat: 'Salato',             name: 'Snack secchi',                                      desc: '4-5 pacchi di taralli, grissini o salatini',                                                                                                             max_quantity: 5,  block_size: 1,  unit: 'pacco',       unit_plural: 'pacchi',      sub_types: ['Taralli', 'Grissini', 'Salatini'] },
  { id: 10, cat: 'Salato',             name: 'Pop-corn e patatine',                               desc: '4-5 buste grandi',                                                                                                                                       max_quantity: 5,  block_size: 1,  unit: 'busta',       unit_plural: 'buste',       sub_types: ['Pop-corn', 'Patatine'] },
  // ---- DOLCE E FRUTTA ----
  { id: 11, cat: 'Dolce e Frutta',     name: 'Torta semplice',                                    desc: 'ciambellone o torta allo yogurt, già tagliata',                                                                                                          max_quantity: 1,  block_size: 1,  unit: 'torta',       unit_plural: 'torte'       },
  { id: 12, cat: 'Dolce e Frutta',     name: 'Torta al cioccolato',                               desc: 'senza creme, già tagliata',                                                                                                                              max_quantity: 1,  block_size: 1,  unit: 'torta',       unit_plural: 'torte'       },
  { id: 13, cat: 'Dolce e Frutta',     name: 'Crostata alla marmellata',                          desc: '2 crostate già tagliate',                                                                                                                                max_quantity: 2,  block_size: 1,  unit: 'crostata',    unit_plural: 'crostate'    },
  { id: 14, cat: 'Dolce e Frutta',     name: 'Panettone',                                         desc: '2 confezioni',                                                                                                                                           max_quantity: 2,  block_size: 1,  unit: 'confezione',  unit_plural: 'confezioni'  },
  { id: 15, cat: 'Dolce e Frutta',     name: 'Pandoro',                                           desc: '2 confezioni',                                                                                                                                           max_quantity: 2,  block_size: 1,  unit: 'confezione',  unit_plural: 'confezioni'  },
  { id: 16, cat: 'Dolce e Frutta',     name: 'Frutta pronta da mangiare',                         desc: 'spiedini di frutta',                                                                                                                                     max_quantity: 1,  block_size: 1,  unit: 'porzione',    unit_plural: 'porzioni'    },
  // ---- BEVANDE ----
  { id: 17, cat: 'Bevande',            name: 'Acqua naturale',                                    desc: '4 casse da 6 bottiglie',                                                                                                                                 max_quantity: 4,  block_size: 1,  unit: 'cassa',       unit_plural: 'casse'       },
  { id: 18, cat: 'Bevande',            name: 'Acqua frizzante',                                   desc: '4 casse da 6 bottiglie',                                                                                                                                 max_quantity: 4,  block_size: 1,  unit: 'cassa',       unit_plural: 'casse'       },
  { id: 19, cat: 'Bevande',            name: 'Succhi di frutta brick con cannuccia',              desc: '5 confezioni multiple',                                                                                                                                  max_quantity: 5,  block_size: 1,  unit: 'confezione',  unit_plural: 'confezioni'  },
  { id: 20, cat: 'Bevande',            name: 'Tè freddo brick con cannuccia',                     desc: '5 confezioni multiple',                                                                                                                                  max_quantity: 5,  block_size: 1,  unit: 'confezione',  unit_plural: 'confezioni'  },
  { id: 21, cat: 'Bevande',            name: 'Bibite varie',                                      desc: '10 bottiglie grandi',                                                                                                                                    max_quantity: 10, block_size: 5,  unit: 'bottiglia',   unit_plural: 'bottiglie'   },
  { id: 22, cat: 'Bevande',            name: 'Prosecco',                                          desc: '9 bottiglie',                                                                                                                                            max_quantity: 9,  block_size: 3,  unit: 'bottiglia',   unit_plural: 'bottiglie'   },
  // ---- TAVOLA E LOGISTICA ----
  { id: 23, cat: 'Tavola e Logistica', name: 'Set tavola completo',                               desc: '100 piatti + 100 bicchieri + 200 tovaglioli + 3 pacchi salviette umidificate + 2 rotoli tovaglie di carta + 2 pennarelli per i nomi + sacchi spazzatura', max_quantity: 1,  block_size: 1,  unit: 'set',         unit_plural: 'set'         },
  { id: 24, cat: 'Tavola e Logistica', name: 'Snack confezionati per allergie/intolleranze',      desc: 'Dedicati a bimbi con allergie o intolleranze — segnalare specifica allergia',                                                                            max_quantity: 1,  block_size: 1,  unit: 'porzione',    unit_plural: 'porzioni'    },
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
    <p class="modal-sub">Scadenza: <strong>2 dicembre 2026</strong></p>

    ${countdownHtml}

    <span class="section-label">Come fare il video</span>
    <ul class="steps-list">
      <li>
        <span class="step-n">1</span>
        <span>Registra un video di massimo <strong>5 secondi</strong>, <strong>formato verticale</strong></span>
      </li>
      <li>
        <span class="step-n">2</span>
        <span>Il bambino/a può dire quello che vuole, ad esempio: <em>"Buon Natale maestre!", "Tanti auguri!" o "Buone feste!"</em></span>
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
      <a class="pay-row" href="https://wa.me/${MICHELA_WA_NUMBER}" target="_blank" rel="noopener noreferrer">
        <div class="pay-icon"><img src="icons/iconCash.png" alt="Contanti"></div>
        <div>
          <div class="pay-name">Contanti</div>
          <div class="pay-detail">Busta chiusa con il nome del bambino a <strong>Giorgia Barzanò</strong> in classe — poi avvisa Le rappresentanti su WhatsApp</div>
        </div>
        <span class="pay-arr">→</span>
      </a>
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
      currentBookings[r.item_id].push({ id: r.id, family: r.family_name, quantity: r.quantity, note: r.note });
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

function parseNote(note) {
  if (!note) return null;
  try { return JSON.parse(note); } catch { return null; }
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
      const bookedTotal = booked.reduce((sum, b) => sum + (b.quantity || 1), 0);
      const remaining   = item.max_quantity - bookedTotal;
      const isFull      = remaining <= 0;
      const isSingle    = item.max_quantity === 1 && item.block_size === 1;

      /* Riga per ogni famiglia prenotata */
      const bookedHtml = booked.map(b => {
        const qty      = b.quantity || 1;
        const unitLbl  = qty === 1 ? item.unit : item.unit_plural;
        const qtyLabel = isSingle ? '' : `: ${qty} ${unitLbl}`;

        /* Composizione sub-tipo (item 9 e 10) */
        const noteData = parseNote(b.note);
        const noteHtml = noteData
          ? `<div class="item-note">${Object.entries(noteData).map(([k,v]) => `${v}× ${k}`).join(' · ')}</div>`
          : '';

        return `<div class="item-booked">
          <div>
            <span>+ Famiglia ${esc(b.family)}${qtyLabel}</span>
            ${noteHtml}
          </div>
          ${isAdmin ? `<button class="btn-del" onclick="deleteBookingRow(${b.id})" title="Elimina prenotazione">×</button>` : ''}
        </div>`;
      }).join('');

      /* Barra stato (solo se l'articolo ha più di un blocco prenotabile) */
      const qtyBarHtml = item.max_quantity > item.block_size
        ? `<div class="item-qty-bar">${bookedTotal} su ${item.max_quantity} ${item.unit_plural}</div>`
        : '';

      let actionHtml;
      if (isFull) {
        actionHtml = `<span class="item-full-txt">Completo</span>`;
      } else if (isSingle) {
        actionHtml = `<button class="btn-prenota" onclick="openBookingDialog(${item.id})">Prenota</button>`;
      } else {
        const remBlocks = Math.floor(remaining / item.block_size);
        const remLabel  = remBlocks === 1 ? '1 rimasta' : `${remBlocks} rimaste`;
        actionHtml = `<button class="btn-prenota" onclick="openBookingDialog(${item.id})">Prenota<br><small>${remLabel}</small></button>`;
      }

      html += `
        <div class="item-row" id="item-row-${item.id}">
          <span class="item-num">#${item.id}</span>
          <div class="item-info">
            <div class="item-name">${esc(item.name)}</div>
            <div class="item-desc">${esc(item.desc)}</div>
            ${qtyBarHtml}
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
  if (!item) return;

  const booked      = currentBookings[item.id] || [];
  const bookedTotal = booked.reduce((sum, b) => sum + (b.quantity || 1), 0);
  const remaining   = item.max_quantity - bookedTotal;
  const isSingle    = item.max_quantity === 1 && item.block_size === 1;

  document.getElementById('booking-item-name').textContent = item.name;
  document.getElementById('booking-name-input').value = '';
  document.getElementById('booking-error').classList.add('hidden');

  /* Info riepilogo */
  const qtyInfo = document.getElementById('booking-qty-info');
  if (qtyInfo) {
    if (!isSingle) {
      qtyInfo.textContent = `${item.unit_plural.charAt(0).toUpperCase() + item.unit_plural.slice(1)} disponibili: ${remaining} su ${item.max_quantity}`;
      qtyInfo.classList.remove('hidden');
    } else {
      qtyInfo.classList.add('hidden');
    }
  }

  /* Caso C — sub-tipi (item 9 e 10) */
  const subtypesWrap = document.getElementById('booking-subtypes');
  const qtyWrap      = document.getElementById('booking-qty-wrap');

  if (item.sub_types) {
    if (qtyWrap) qtyWrap.classList.add('hidden');
    if (subtypesWrap) {
      subtypesWrap.innerHTML = item.sub_types.map(st =>
        `<div class="subtype-row">
          <label>${esc(st)}</label>
          <input type="number" class="subtype-input" data-subtype="${esc(st)}" min="0" value="0">
        </div>`
      ).join('') +
      `<div class="subtype-total" id="subtype-total">Totale: 0 ${item.unit_plural} (max ${remaining})</div>`;
      subtypesWrap.classList.remove('hidden');

      /* Aggiorna totale live */
      subtypesWrap.querySelectorAll('.subtype-input').forEach(inp => {
        inp.addEventListener('input', () => {
          const tot = [...subtypesWrap.querySelectorAll('.subtype-input')]
            .reduce((s, i) => s + (parseInt(i.value) || 0), 0);
          const totalEl = document.getElementById('subtype-total');
          if (totalEl) totalEl.textContent = `Totale: ${tot} ${tot === 1 ? item.unit : item.unit_plural} (max ${remaining})`;
        });
      });
    }

  /* Caso B — select blocchi */
  } else if (!isSingle) {
    if (subtypesWrap) subtypesWrap.classList.add('hidden');
    if (qtyWrap) {
      const select = document.getElementById('booking-qty-select');
      if (select) {
        select.innerHTML = '';
        for (let n = item.block_size; n <= remaining; n += item.block_size) {
          const lbl    = `${n} ${n === 1 ? item.unit : item.unit_plural}`;
          const opt    = document.createElement('option');
          opt.value    = n;
          opt.textContent = lbl;
          select.appendChild(opt);
        }
      }
      qtyWrap.classList.remove('hidden');
    }

  /* Caso A — prenotazione singola */
  } else {
    if (subtypesWrap) subtypesWrap.classList.add('hidden');
    if (qtyWrap) qtyWrap.classList.add('hidden');
  }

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
    errorEl.textContent = 'Inserisci il cognome del bambino prima di confermare.';
    errorEl.classList.remove('hidden');
    input.focus();
    return;
  }

  const item = ITEMS.find(i => i.id === currentBookingItemId);
  if (!item) return;

  const booked      = currentBookings[item.id] || [];
  const bookedTotal = booked.reduce((sum, b) => sum + (b.quantity || 1), 0);
  const remaining   = item.max_quantity - bookedTotal;

  let qty  = 1;
  let note = null;

  const subtypesWrap = document.getElementById('booking-subtypes');
  const qtyWrap      = document.getElementById('booking-qty-wrap');

  /* Caso C — sub-tipi */
  if (item.sub_types && subtypesWrap && !subtypesWrap.classList.contains('hidden')) {
    const inputs  = subtypesWrap.querySelectorAll('.subtype-input');
    const noteObj = {};
    inputs.forEach(inp => { noteObj[inp.dataset.subtype] = parseInt(inp.value) || 0; });
    qty = Object.values(noteObj).reduce((s, v) => s + v, 0);
    if (qty < 1) {
      errorEl.textContent = `Inserisci almeno un pezzo per procedere.`;
      errorEl.classList.remove('hidden');
      return;
    }
    if (qty > remaining) {
      errorEl.textContent = `Quantità totale (${qty}) supera il disponibile (${remaining} ${item.unit_plural}).`;
      errorEl.classList.remove('hidden');
      return;
    }
    note = JSON.stringify(noteObj);

  /* Caso B — select blocchi */
  } else if (qtyWrap && !qtyWrap.classList.contains('hidden')) {
    const select = document.getElementById('booking-qty-select');
    qty = select ? (parseInt(select.value) || item.block_size) : item.block_size;
  }

  btn.disabled    = true;
  btn.textContent = 'In corso…';

  try {
    const result = await bookItemQty(currentBookingItemId, name, qty, item.max_quantity, note);
    if (result.success) {
      closeBookingDialog();
      await loadBookings();
    } else {
      errorEl.textContent = 'Spiacente, la quantità richiesta non è più disponibile. La lista è stata aggiornata.';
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
      Per il Presepe Vivente cerchiamo volontari disponibili ad aiutare nelle attività di
      <strong>montaggio, vendita biglietti e smontaggio</strong>.
      Rispondi al sondaggio su WhatsApp per indicare in quali turni sei disponibile!
    </p>

    <a href="${SONDAGGIO_WA_LINK}" class="btn btn-wa btn-full" target="_blank" rel="noopener noreferrer">
      ${SVG_WA} Indica la tua disponibilità su WhatsApp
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
  document.getElementById('booking-qty-select').addEventListener('keydown', e => {
    if (e.key === 'Enter') confirmBooking();
  });

  updateCard1();
  setInterval(updateCard1, 1000);
});
