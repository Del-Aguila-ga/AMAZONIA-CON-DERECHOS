import { createClient } from '@supabase/supabase-js';

// Public Supabase endpoint & publishable key (safe for frontend browser builds on Vercel)
const DEFAULT_SUPABASE_URL = 'https://vkwzqmrvizvraiwzawfm.supabase.co';
const DEFAULT_SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_6-XPWk4Rxw4KJqeD-CgNaQ_5dcjT3FS';

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL || DEFAULT_SUPABASE_URL).trim();
const supabaseAnonKey = (
  import.meta.env.VITE_SUPABASE_ANON_KEY || DEFAULT_SUPABASE_PUBLISHABLE_KEY
).trim();

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: false,
      },
    })
  : null;
