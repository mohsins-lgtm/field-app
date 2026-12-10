// =====================================================================
// SETTINGS — fill in the two lines marked CHANGE ME, then save.
// Find them in Supabase: Project Settings → API.
// The "anon" key is designed to be public. NEVER put the
// "service_role" key in this file.
// =====================================================================
window.APP_CONFIG = {
  SUPABASE_URL: 'https://uhgmydhlkinomrckjran.supabase.co',   // CHANGE ME
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVoZ215ZGhsa2lub21yY2tqcmFuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY4ODQwNDEsImV4cCI6MjExMjQ2MDA0MX0.tvU248Op1CeTcxlTXqlH44v-6RmJtLTXV3CmyuK7A0o',          // CHANGE ME

  // Default screen language. Users can switch to मराठी or हिन्दी.
  DEFAULT_LANGUAGE: 'en',

  // Where photos and voice notes are stored: 'onedrive' (Microsoft 365) or 'supabase'.
  STORAGE: 'onedrive',

  // Max photos per person per day (keeps free storage from filling up).
  MAX_PHOTOS_PER_DAY: 3,
};
