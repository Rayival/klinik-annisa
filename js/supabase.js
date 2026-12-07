// Konfigurasi Koneksi Supabase Klinik Annisa
const SUPABASE_URL = 'https://picmbqlguwloicgbhihw.supabase.co';
const SUPABASE_KEY = 'sb_publishable_4QQdDuPNOHDEwNW6-ffq6w_2w0H7Hax';

// Inisialisasi Client Supabase dari CDN global
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);