# Classe 2C — Dicembre 2026

Sito statico per la gestione delle scadenze di dicembre per le famiglie della Classe 2C.

## Funzionalità

Il sito è composto da quattro card in layout bento grid:

| Card | Contenuto | Scadenza |
|---|---|---|
| **Manda il video** | Istruzioni + countdown + link WhatsApp a Michela | 2 Dicembre |
| **Quota Merenda Natalizia** | €20 — metodi di pagamento (Satispay, PayPal, Revolut, contanti) | 4 Dicembre |
| **Organizzazione merenda natalizia** | Lista 24 articoli prenotabili a blocchi con sub-tipo per snack | Festa 12 Dicembre |
| **Presepe** | Volontari per montaggio/vendita/smontaggio — link sondaggio WhatsApp | 19 Dicembre |

## Stack tecnico

- **Frontend**: HTML/CSS/JS vanilla — nessun framework, nessun build step
- **Font**: Space Grotesk via Google Fonts
- **Database**: Supabase (PostgreSQL free tier) con Row Level Security
- **Deploy**: Vercel — auto-deploy ad ogni push su `main`

## Struttura file

```
├── index.html          # Struttura HTML, 4 card, dialog prenotazione e admin
├── style.css           # Layout bento grid, tema natalizio, responsive mobile
├── app.js              # Logica UI: modal, countdown, rendering lista, booking dialog
├── supabase-client.js  # Client Supabase: fetchAllBookings, bookItemQty, deleteBooking
├── icons/              # Icone pagamento (Satispay, PayPal, Revolut, Cash) + decorative
└── wallpaper/          # Immagine di sfondo ottimizzata (bg.jpg, ~800KB)
```

## Setup

### 1. Credenziali

Inserire i valori reali in `supabase-client.js`:

```javascript
const SUPABASE_URL      = 'https://<project>.supabase.co';
const SUPABASE_ANON_KEY = '<anon-key>';
```

E in `app.js`:

```javascript
const ADMIN_PASSWORD = '<password-rappresentanti>';
```

> **Nota**: la chiave `anon` di Supabase è pubblica per design — la sicurezza si gestisce tramite le RLS policies sul DB. La password admin invece non dovrebbe stare nel codice pubblico; reinserirla solo quando si riattiva il booking.

### 2. Database Supabase

Eseguire nel SQL Editor di Supabase:

```sql
-- Tabella prenotazioni
CREATE TABLE bookings (
  id          SERIAL PRIMARY KEY,
  item_id     INTEGER NOT NULL,
  family_name TEXT    NOT NULL,
  quantity    INTEGER NOT NULL DEFAULT 1,
  note        TEXT,
  booked_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- RLS
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Lettura pubblica"     ON bookings FOR SELECT USING (true);
CREATE POLICY "Inserimento pubblico" ON bookings FOR INSERT WITH CHECK (true);
CREATE POLICY "Cancellazione admin"  ON bookings FOR DELETE USING (true);

-- Permessi
GRANT SELECT, INSERT ON bookings TO anon;
GRANT USAGE ON SEQUENCE bookings_id_seq TO anon;

-- Funzione atomica per prenotazione a blocchi (evita race condition)
-- note: JSON opzionale con composizione sub-tipo (es. snack secchi, pop-corn)
CREATE OR REPLACE FUNCTION book_item_qty(
  p_item_id     INTEGER,
  p_family_name TEXT,
  p_quantity    INTEGER,
  p_max_qty     INTEGER,
  p_note        TEXT DEFAULT NULL
) RETURNS TEXT LANGUAGE plpgsql SECURITY DEFINER AS $$
DECLARE current_booked INTEGER;
BEGIN
  SELECT COALESCE(SUM(quantity), 0) INTO current_booked
  FROM bookings WHERE item_id = p_item_id;
  IF current_booked + p_quantity > p_max_qty THEN
    RETURN 'full';
  END IF;
  INSERT INTO bookings (item_id, family_name, quantity, note)
  VALUES (p_item_id, p_family_name, p_quantity, p_note);
  RETURN 'ok';
END;
$$;

GRANT EXECUTE ON FUNCTION book_item_qty TO anon;
```

Se lo schema cache di Supabase non si aggiorna dopo modifiche alla tabella:

```sql
NOTIFY pgrst, 'reload schema';
```

### 3. Deploy su Vercel

Il progetto è collegato a Vercel via GitHub. Ogni push su `main` fa scattare un deploy automatico. Non è necessaria nessuna configurazione aggiuntiva — è un sito completamente statico.

## Nascondere/riattivare il box prenotazioni

Per **nascondere** temporaneamente il box merenda (es. in attesa di apertura ufficiale):

1. In `index.html`, aggiungere `style="display:none"` alla card--portare
2. In `style.css`, cambiare `.card--presepe` a `grid-column: 1 / -1` per riempire la riga
3. Svuotare le credenziali in `supabase-client.js` e `app.js` se si vuole rimuoverle dal codice pubblico

Per **riattivare**: operazioni inverse + reinserire le credenziali.

## Sistema di prenotazione

La lista articoli (**24 voci** in 4 categorie) supporta prenotazioni a **blocchi**:

- Ogni articolo ha `max_quantity`, `block_size` e `unit_plural` per la visualizzazione corretta
- La quantità prenotabile è sempre un multiplo di `block_size` (es. pizzette: blocchi da 20; prosecco: blocchi da 3)
- La select nel dialog mostra solo le opzioni disponibili in base al rimanente
- **Item 9 e 10** (Snack secchi, Pop-corn): input separati per sub-tipo (Taralli/Grissini/Salatini; Pop-corn/Patatine) — la composizione viene salvata come JSON nel campo `note` e mostrata nella lista
- La lista si aggiorna automaticamente ogni 30 secondi
- La prenotazione avviene tramite la funzione SQL atomica `book_item_qty` che previene race condition

### Accesso admin (rappresentanti)

Le rappresentanti possono accedere con la password per cancellare singole prenotazioni. Il pulsante "Accesso rappresentanti" è in fondo alla lista articoli.

## Contatti configurati

| Variabile | Descrizione |
|---|---|
| `MICHELA_WA_NUMBER` | Numero WhatsApp per invio video (formato internazionale senza +) |
| `SATISPAY_LINK` | Link QR Satispay |
| `PAYPAL_LINK` | Link PayPal.me |
| `REVOLUT_LINK` | Link Revolut |
| `SONDAGGIO_WA_LINK` | Link gruppo WhatsApp sondaggio Presepe |
