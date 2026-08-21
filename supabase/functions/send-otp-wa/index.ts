// Template: kirim OTP via WhatsApp.
// Pilih satu provider (Fonnte / Wablas / Meta WA Business API) lalu isi credential lewat secrets.
// Env yang diharapkan (contoh untuk Fonnte): WA_API_URL, WA_API_TOKEN.
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const { phone, otp } = await req.json();
    if (!phone || !otp) {
      return new Response(JSON.stringify({ error: "phone & otp required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const apiUrl = Deno.env.get("WA_API_URL");
    const apiToken = Deno.env.get("WA_API_TOKEN");

    if (!apiUrl || !apiToken) {
      // Belum dikonfigurasi — kembalikan template-mode supaya developer tahu.
      console.log(`[TEMPLATE] would send OTP ${otp} to ${phone}`);
      return new Response(
        JSON.stringify({ ok: true, mode: "template", message: "Set WA_API_URL & WA_API_TOKEN secrets to enable real sending." }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const message = `Kode OTP SPMB Anda: ${otp}\nBerlaku 5 menit. Jangan bagikan ke siapa pun.`;

    // Contoh request (sesuaikan dengan provider Anda)
    const res = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: apiToken },
      body: JSON.stringify({ target: phone, message }),
    });

    const data = await res.json().catch(() => ({}));
    return new Response(JSON.stringify({ ok: res.ok, providerResponse: data }), {
      status: res.ok ? 200 : 502,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
