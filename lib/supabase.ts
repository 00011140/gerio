import { createClient, type SupabaseClient } from '@supabase/supabase-js'

function supabaseProjectUrl(): string | undefined {
  return (
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.SUPABASE_URL
  )
}

function supabaseAnonKey(): string | undefined {
  return (
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.SUPABASE_ANON_KEY
  )
}

let browserClient: SupabaseClient | null = null

/** Browser-safe anon client (if you import this from client components, expose URL + anon via NEXT_PUBLIC_* or compatible names). */
export function getSupabaseBrowserClient(): SupabaseClient {
  if (browserClient) return browserClient

  const url = supabaseProjectUrl()
  const key = supabaseAnonKey()

  if (!url || !key) {
    throw new Error(
      'Supabase: set NEXT_PUBLIC_SUPABASE_URL / SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY / SUPABASE_ANON_KEY.'
    )
  }

  browserClient = createClient(url, key)
  return browserClient
}
