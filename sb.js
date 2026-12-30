/* ===================== MB CV — Supabase ===================== */
window.MB = {
  url: 'https://sqxhttkblxkwvxckniev.supabase.co',
  key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNxeGh0dGtibHhrd3Z4Y2tuaWV2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU3MzQ3MDcsImV4cCI6MjExMTMxMDcwN30.mdCY56cK6M_eD9OGzvT7lCJOQj5jFrTyVR5M92DnBUw',
  client: null
};
(function () {
  if (!window.supabase || !window.supabase.createClient) return;
  try {
    window.MB.client = window.supabase.createClient(window.MB.url, window.MB.key, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }
    });
  } catch (e) { window.MB.client = null; }
})();
