// Authenticated API boundary. No inbox content is accepted from the browser.
// Provider credentials belong in Supabase secrets; never expose them to Vite.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { corsHeaders } from '../_shared/cors.ts';
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  const auth = req.headers.get('Authorization');
  if (!auth) return Response.json({ error: 'Unauthorized' }, { status: 401, headers: corsHeaders });
  const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!, { global: { headers: { Authorization: auth } } });
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) return Response.json({ error: 'Unauthorized' }, { status: 401, headers: corsHeaders });
  // Intentionally unavailable until provider OAuth verification and token vault are configured.
  return Response.json({ error: 'Provider integration is not configured', code: 'PROVIDER_NOT_CONFIGURED' }, { status: 501, headers: corsHeaders });
});
