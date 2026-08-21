// Edge Function: trigger-balesotomatis
// Dipicu oleh Database Webhook saat ada baris baru di spmb_leads.
// Menembakkan API eksternal (WA Business API) untuk kirim pesan otomatis berisi
// instruksi langkah selanjutnya + tautan pembayaran formulir.

import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

interface DbWebhookPayload {
  type: "INSERT" | "UPDATE" | "DELETE";
  table: string;
  record: {
    id: string;
    parent_name: string;
    student_name: string;
    whatsapp_number: string;
    status: string;
    created_at: string;
  } | null;
  old_record: unknown;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const payload = (await req.json()) as DbWebhookPayload;

    // Hanya proses event INSERT pada spmb_leads
    if (payload.type !== "INSERT" || !payload.record) {
      return new Response(JSON.stringify({ skipped: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const lead = payload.record;
    const WA_API_URL = Deno.env.get("WA_API_URL");
    const WA_API_TOKEN = Deno.env.get("WA_API_TOKEN");
    const PAYMENT_LINK = Deno.env.get("PAYMENT_LINK") ?? "https://example.com/pay";

    if (!WA_API_URL || !WA_API_TOKEN) {
      console.warn("WA_API_URL / WA_API_TOKEN belum dikonfigurasi — pesan tidak terkirim.");
      return new Response(JSON.stringify({ ok: false, reason: "wa_not_configured" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      });
    }

    const message =
      `Assalamualaikum ${lead.parent_name},\n\n` +
      `Terima kasih telah mendaftarkan *${lead.student_name}* ke Sekolah Cinta Ilmu.\n\n` +
      `Langkah selanjutnya: lakukan pembayaran formulir di tautan berikut:\n${PAYMENT_LINK}\n\n` +
      `Setelah pembayaran terverifikasi, Anda dapat login di halaman SPMB untuk mengisi formulir lengkap.\n\n` +
      `— Tim PPDB SCI`;

    // TODO: sesuaikan body dengan provider Anda (Fonnte / Wablas / Meta Cloud API)
    const waRes = await fetch(WA_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${WA_API_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        target: lead.whatsapp_number,
        message,
      }),
    });

    const waBody = await waRes.text();
    console.log("WA send result:", waRes.status, waBody);

    return new Response(JSON.stringify({ ok: waRes.ok, status: waRes.status }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (err) {
    console.error("trigger-balesotomatis error:", err);
    return new Response(JSON.stringify({ error: String(err) }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
