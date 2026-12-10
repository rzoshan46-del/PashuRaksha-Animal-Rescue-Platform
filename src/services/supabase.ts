import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { envConfig, isSupabaseConfigured } from '@/config/env';

let supabaseInstance: SupabaseClient | null = null;

/**
 * Returns the singleton Supabase client when environment variables are present,
 * or null if the project has not yet been connected to a Supabase instance.
 */
export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) {
    return null;
  }

  if (!supabaseInstance) {
    supabaseInstance = createClient(
      envConfig.supabaseUrl,
      envConfig.supabaseAnonKey,
      {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
        },
      }
    );
  }

  return supabaseInstance;
}
