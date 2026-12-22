// Configuration for Supabase
// You can replace these with your new Supabase Project credentials anytime!
const SUPABASE_CONFIG = {
  url: window.__ENV__?.VITE_SUPABASE_URL || 'https://uclhwvgwofdgnljkcxwz.supabase.co',
  anonKey: window.__ENV__?.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVjbGh3dmd3b2ZkZ25samtjeHd6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc1NTU4MzUsImV4cCI6MjExMzEzMTgzNX0.sspSYzyUPmsVgDziC6b-IPLTN9xvouG9boK96fRhloc'
};

// Switch these on once the Supabase side is set up (docs/setup-login-payment.md).
// While they are false the app behaves exactly as before and never contacts Supabase.
const FEATURES = {
  questionBank: true,   // questions stored in Supabase
  accounts: false,      // Google login, packages and manual bKash payment
  ...(window.__ENV__?.FEATURES || {})
};

// Changed by tools/release.py on every release. The profile page shows it, so you can see which version a phone has.
const APP_VERSION = "0.23.2";
