import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

// 🔥 Multi-user support (per email session)
const getStorageKey = () => {
  const email = localStorage.getItem("activeUserEmail") || "default";
  return `auth-${email}`;
};

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: false, // 🔥 prevents magic link behavior
    storage: window.localStorage,
    storageKey: getStorageKey(),
  },
});