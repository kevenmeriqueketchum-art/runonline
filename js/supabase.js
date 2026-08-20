const SUPABASE_URL =
  "https://umkozyislwzknpwgdfmk.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_Eet73ez0v-2p2HOmNoHgOw_tpedp1el";

const runOnlineSupabase =
  window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
  );
