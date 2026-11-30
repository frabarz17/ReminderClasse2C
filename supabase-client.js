/* ============================================================
   SUPABASE — configurazione
   ============================================================ */

const SUPABASE_URL      = 'https://kyznkscrufgsmokexfxg.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_nJQoZjksrFD_C_RFpOFvUQ_oKCHWOyx';

const { createClient } = supabase;
const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

/* Legge tutte le prenotazioni esistenti */
async function fetchAllBookings() {
  const { data, error } = await supabaseClient
    .from('bookings')
    .select('id, item_id, family_name, quantity, note')
    .order('booked_at', { ascending: true });

  if (error) throw error;
  return data || [];
}

/* Prenota una quantità di un articolo in modo atomico via RPC.
   La funzione SQL controlla la capienza prima di inserire,
   eliminando race condition tra prenotazioni simultanee.
   Ritorna { success: true } oppure { success: false, reason: 'full' } */
async function bookItemQty(itemId, familyName, qty, maxQty, note = null) {
  const { data, error } = await supabaseClient.rpc('book_item_qty', {
    p_item_id:     itemId,
    p_family_name: familyName,
    p_quantity:    qty,
    p_max_qty:     maxQty,
    p_note:        note,
  });
  if (error) throw error;
  return { success: data === 'ok', reason: data === 'full' ? 'full' : undefined };
}

/* Elimina una prenotazione per id (solo admin) */
async function deleteBooking(id) {
  const { error } = await supabaseClient
    .from('bookings')
    .delete()
    .eq('id', id);
  if (error) throw error;
}
