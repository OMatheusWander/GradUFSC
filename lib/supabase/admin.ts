import { createClient } from "@supabase/supabase-js";

// Admin client using the service role key. Only use this on the server.
// Bypasses RLS and can manage users (e.g. create confirmed users without email).
export function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    },
  );
}
