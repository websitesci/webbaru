import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Lock, Eye, EyeOff, RefreshCw } from "lucide-react";
import {
  setCooldown as persistCooldown,
  getCooldownRemaining,
  checkRateLimit,
  recordAttempt,
} from "@/lib/rateLimit";

const phoneToEmail = (phone: string) => `${phone.replace(/\D/g, "")}@spmb.sci.local`;
const OTP_COOLDOWN_SEC = 60;
const OTP_SEND_LIMIT = { maxAttempts: 5, windowSec: 60 * 60, lockoutSec: 30 * 60 };
const fmt = (s: number) => (s < 60 ? `${s}d` : `${Math.floor(s / 60)}m ${s % 60}d`);

const BuatPassword = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  const [pwd, setPwd] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [phone, setPhone] = useState<string | null>(null);
  const [cooldown, setCooldownState] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      if (phone) setCooldownState(getCooldownRemaining(`otp:${phone}`));
    }, 1000);
    return () => clearInterval(t);
  }, [phone]);


  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) {
        toast.error("Sesi tidak valid. Silakan login ulang.");
        navigate("/auth-spmb", { replace: true });
        return;
      }
      setPhone(data.user.phone ? `+${data.user.phone}` : null);
      setChecking(false);
    });
  }, [navigate]);

  const submit = async () => {
    if (pwd.length < 6) return toast.error("Password minimal 6 karakter");
    if (pwd !== confirm) return toast.error("Konfirmasi password tidak cocok");
    setLoading(true);

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setLoading(false);
      toast.error("Sesi habis. Login ulang.");
      return navigate("/auth-spmb", { replace: true });
    }

    const userPhone = user.phone ? `+${user.phone}` : phone;
    if (!userPhone) {
      setLoading(false);
      return toast.error("Nomor WhatsApp tidak ditemukan di sesi");
    }

    // Tambahkan email sintetis + password agar bisa login email/password di lain waktu
    const { error: updErr } = await supabase.auth.updateUser({
      email: phoneToEmail(userPhone),
      password: pwd,
    });
    if (updErr) {
      setLoading(false);
      return toast.error(updErr.message);
    }

    await supabase.from("profiles").upsert(
      { id: user.id, phone_number: userPhone, has_set_password: true },
      { onConflict: "id" }
    );

    setLoading(false);
    toast.success("Password berhasil dibuat");
    navigate("/formulir-spmb", { replace: true });
  };

  const resendOtp = async () => {
    if (!phone) return;
    const remaining = getCooldownRemaining(`otp:${phone}`);
    if (remaining > 0) return toast.error(`Tunggu ${fmt(remaining)} sebelum minta OTP lagi`);
    const rl = checkRateLimit(`otp-send:${phone}`, OTP_SEND_LIMIT);
    if (!rl.ok) return toast.error(`Terlalu banyak permintaan OTP. Coba lagi dalam ${fmt(rl.retryInSec)}.`);
    const { error } = await supabase.auth.signInWithOtp({ phone });
    if (error) return toast.error(error.message);
    recordAttempt(`otp-send:${phone}`);
    persistCooldown(`otp:${phone}`, OTP_COOLDOWN_SEC);
    setCooldownState(OTP_COOLDOWN_SEC);
    toast.success("OTP baru dikirim ke WhatsApp Anda");
  };

  if (checking) {
    return <main className="min-h-screen flex items-center justify-center">Memeriksa sesi...</main>;
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 to-yellow-50 px-4 py-12">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="text-center">
          <div className="mx-auto w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center mb-2">
            <Lock className="w-7 h-7 text-emerald-700" />
          </div>
          <CardTitle className="text-2xl">Buat Password</CardTitle>
          <CardDescription>
            Untuk login berikutnya, cukup gunakan nomor WhatsApp + password ini. Minimal 6 karakter, bebas huruf/angka.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="pwd">Password Baru</Label>
            <div className="relative">
              <Input
                id="pwd"
                type={show ? "text" : "password"}
                placeholder="Minimal 6 karakter"
                value={pwd}
                onChange={(e) => setPwd(e.target.value)}
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                className="absolute inset-y-0 right-0 px-3 flex items-center text-muted-foreground"
                aria-label={show ? "Sembunyikan" : "Tampilkan"}
              >
                {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirm">Konfirmasi Password</Label>
            <Input
              id="confirm"
              type={show ? "text" : "password"}
              placeholder="Ulangi password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />
          </div>
          <Button onClick={submit} disabled={loading} className="w-full">
            {loading ? "Menyimpan..." : "Simpan & Lanjut ke Formulir"}
          </Button>
          <button
            type="button"
            onClick={resendOtp}
            disabled={cooldown > 0 || loading}
            className="w-full text-sm text-emerald-700 font-medium hover:underline disabled:text-muted-foreground disabled:cursor-not-allowed inline-flex items-center justify-center gap-1.5 pt-1"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            {cooldown > 0 ? `Kirim ulang OTP (${cooldown}s)` : "Kirim ulang OTP ke WhatsApp"}
          </button>
        </CardContent>
      </Card>
    </main>
  );
};

export default BuatPassword;
