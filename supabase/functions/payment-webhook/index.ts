// Template payment webhook for SPMB.
// Replace signature verification with logic matching your payment provider (Midtrans/Xendit/etc).
import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const body = await req.json();
    // TODO: verify webhook signature from your payment gateway here.
    // const signature = req.headers.get("x-signature"); ...

    const userId: string | undefined = body.user_id ?? body.metadata?.user_id;
    const status: string | undefined = body.status ?? body.transaction_status;

    if (!userId) {
      return new Response(JSON.stringify({ error: "user_id missing" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const paidStatuses = ["paid", "settlement", "success", "capture"];
    const isPaid = status ? paidStatuses.includes(status.toLowerCase()) : true;

    if (!isPaid) {
      return new Response(JSON.stringify({ ok: true, ignored: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    const { error } = await supabase
      .from("profiles")
      .update({ is_paid: true })
      .eq("id", userId);

    if (error) throw error;

    return new Response(JSON.stringify({ ok: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
