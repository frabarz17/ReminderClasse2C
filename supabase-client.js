/* ============================================================
   SUPABASE — configurazione

   PASSAGGI (5 minuti):
   1. Vai su https://supabase.com e crea un account gratuito
   2. Crea un nuovo progetto (scegli regione: Frankfurt per l'Europa)
   3. Nel progetto, vai su: SQL Editor > incolla ed esegui l'SQL qui sotto
   4. Vai su: Settings > API
   5. Copia "Project URL" e incollalo in SUPABASE_URL
   6. Copia "anon public" key e incollalo in SUPABASE_ANON_KEY

   SQL DA ESEGUIRE NEL SQL EDITOR DI SUPABASE:
   ─────────────────────────────────────────────────────────────
   CREATE TABLE bookings (
     id          SERIAL PRIMARY KEY,
     item_id     SMALLINT    NOT NULL,
     slot        SMALLINT    NOT NULL DEFAULT 1,
     family_name TEXT        NOT NULL,
     booked_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
     CONSTRAINT uq_item_slot UNIQUE (item_id, slot)
   );

   ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

   CREATE POLICY "public_read"
     ON bookings FOR SELECT USING (true);

   CREATE POLICY "public_insert"
     ON bookings FOR INSERT WITH CHECK (true);
   ─────────────────────────────────────────────────────────────

   Per cancellare una prenotazione sbagliata:
   Supabase Dashboard > Table Editor > bookings > trova la riga > elimina
   ============================================================ */

const SUPABASE_URL      = 'https://kyznkscrufgsmokexfxg.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_nJQoZjksrFD_C_RFpOFvUQ_oKCHWOyx';

const { createClient } = supabase;
const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

/* Legge tutte le prenotazioni esistenti */
async function fetchAllBookings() {
  const { data, error } = await supabaseClient
    .from('bookings')
    .select('id, item_id, slot, family_name')
    .order('booked_at', { ascending: true });

  if (error) throw error;
  return data || [];
}

/* Elimina una prenotazione per id (solo admin) */
async function deleteBooking(id) {
  const { error } = await supabaseClient
    .from('bookings')
    .delete()
    .eq('id', id);
  if (error) throw error;
}

/* Tenta di prenotare un item, provando slot 1 poi slot 2 (per item multi-famiglia).
   Ritorna { success: true } oppure { success: false, reason: 'full' }
   Il UNIQUE constraint a livello DB garantisce che due prenotazioni simultanee
   sullo stesso (item_id, slot) non siano mai entrambe accettate. */
async function bookItem(itemId, familyName, maxSlots) {
  for (let slot = 1; slot <= maxSlots; slot++) {
    const { error } = await supabaseClient
      .from('bookings')
      .insert({ item_id: itemId, slot: slot, family_name: familyName });

    if (!error) return { success: true };

    // 23505 = unique_violation → slot già occupato, prova il successivo
    if (error.code !== '23505') throw error;
  }
  return { success: false, reason: 'full' };
}
