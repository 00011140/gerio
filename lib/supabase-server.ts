import { createClient, type SupabaseClient } from '@supabase/supabase-js'

function supabaseProjectUrl(): string | undefined {
  return (
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.SUPABASE_URL
  )
}

let adminClient: SupabaseClient | null = null

/** Server-only: uses the service role key. Lazily created so Netlify builds do not require secrets at compile time. */
export function getSupabaseAdmin(): SupabaseClient {
  if (adminClient) return adminClient

  const url = supabaseProjectUrl()
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !serviceKey) {
    throw new Error(
      'Supabase admin: set NEXT_PUBLIC_SUPABASE_URL or SUPABASE_URL, and SUPABASE_SERVICE_ROLE_KEY (Netlify: Site settings → Environment variables).'
    )
  }

  adminClient = createClient(url, serviceKey)
  return adminClient
}
