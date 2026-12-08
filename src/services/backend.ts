import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

/**
 * Accounts are paused: the hosted Supabase project was removed, so the sign-in
 * pages show "Accounts coming soon" and everyone uses guest mode. Set to true
 * (with working keys) to switch real accounts back on.
 */
const ACCOUNTS_ENABLED = false

/**
 * 'supabase' — real accounts, Postgres, RLS.
 * 'demo'     — no backend: a single local workspace stored in this
 *              browser only. Clearly labelled in the UI.
 */
export const backendMode: 'supabase' | 'demo' = ACCOUNTS_ENABLED && url && anonKey ? 'supabase' : 'demo'

export const supabase: SupabaseClient | null =
  backendMode === 'supabase'
    ? createClient(url!, anonKey!, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
      })
    : null
