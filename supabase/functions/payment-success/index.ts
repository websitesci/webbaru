// Edge Function: payment-success
// Menerima webhook dari payment gateway, lalu mengubah status spmb_leads
// dari 'LEAD' menjadi 'PAID' berdasarkan nomor WhatsApp.
//
// Body yang diharapkan (sesuaikan dengan gateway Anda):
// { whatsapp_number: "+628xxx", amount: 250000, status: "paid", signature?: "..." }

import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const WEBHOOK_SECRET = Deno.env.get("PAYMENT_WEBHOOK_SECRET");

const normalizePhone = (raw: string) => {
  let p = String(raw).replace(/\D/g, "");
  if (p.startsWith("0")) p = "62" + p.slice(1);
  if (!p.startsWith("62")) p = "62" + p;
  return "+" + p;
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405, headers: corsHeaders });
  }

  try {
    // Verifikasi signature sederhana via header (sesuaikan dengan gateway Anda)
    if (WEBHOOK_SECRET) {
      const sig = req.headers.get("x-webhook-signature");
      if (sig !== WEBHOOK_SECRET) {
        return new Response(JSON.stringify({ error: "invalid signature" }), {
          status: 401,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
    }

    const body = await req.json();
    const rawPhone: string | undefined = body.whatsapp_number ?? body.phone ?? body.customer_phone;
    const paidStatus: string = String(body.status ?? "paid").toLowerCase();

    if (!rawPhone) {
      return new Response(JSON.stringify({ error: "whatsapp_number required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (paidStatus !== "paid" && paidStatus !== "success" && paidStatus !== "settlement") {
      return new Response(JSON.stringify({ ignored: true, reason: "not paid" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const phone = normalizePhone(rawPhone);
    const admin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    const { data, error } = await admin
      .from("spmb_leads")
      .update({ status: "PAID" })
      .eq("whatsapp_number", phone)
      .select("id, whatsapp_number, status");

    if (error) {
      console.error("update error:", error);
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (!data || data.length === 0) {
      return new Response(JSON.stringify({ ok: false, reason: "lead not found", phone }), {
        status: 404,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    console.log(`Marked PAID: ${phone} (${data.length} row(s))`);
    return new Response(JSON.stringify({ ok: true, updated: data }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (err) {
    console.error("payment-success error:", err);
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
