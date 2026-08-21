import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Phone, ShieldCheck, AlertCircle, Lock, Eye, EyeOff, KeyRound } from "lucide-react";
import {
  setCooldown as persistCooldown,
  getCooldownRemaining,
  checkRateLimit,
  recordAttempt,
  resetAttempts,
} from "@/lib/rateLimit";

const normalizePhone = (raw: string) => {
  let p = raw.replace(/\D/g, "");
  if (p.startsWith("0")) p = "62" + p.slice(1);
  if (!p.startsWith("62")) p = "62" + p;
  return "+" + p;
};

const phoneToEmail = (phone: string) => `${phone.replace(/\D/g, "")}@spmb.sci.local`;

type Step = "phone" | "password" | "otp";

// Rate-limit configs (client-side; localStorage)
const OTP_COOLDOWN_SEC = 60;
const OTP_SEND_LIMIT = { maxAttempts: 5, windowSec: 60 * 60, lockoutSec: 30 * 60 };  // 5/jam, lock 30 mnt
const OTP_VERIFY_LIMIT = { maxAttempts: 5, windowSec: 15 * 60, lockoutSec: 15 * 60 }; // 5/15mnt
const PWD_LOGIN_LIMIT = { maxAttempts: 5, windowSec: 15 * 60, lockoutSec: 15 * 60 };  // 5/15mnt

const fmt = (s: number) => {
  if (s < 60) return `${s}d`;
  const m = Math.floor(s / 60); const r = s % 60;
  return r ? `${m}m ${r}d` : `${m}m`;
};

const AuthSpmb = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [forceOtp, setForceOtp] = useState(false);

  // tick setiap detik untuk update cooldown dari localStorage
  useEffect(() => {
    const t = setInterval(() => {
      const full = phone ? normalizePhone(phone) : "";
      setCooldown(full ? getCooldownRemaining(`otp:${full}`) : 0);
    }, 1000);
    return () => clearInterval(t);
  }, [phone]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate("/formulir-spmb", { replace: true });
    });
  }, [navigate]);

  const sendOtpFor = async (full: string) => {
    const remaining = getCooldownRemaining(`otp:${full}`);
    if (remaining > 0) {
      toast.error(`Tunggu ${fmt(remaining)} sebelum minta OTP lagi`);
      return false;
    }
    const rl = checkRateLimit(`otp-send:${full}`, OTP_SEND_LIMIT);
    if (!rl.ok) {
      toast.error(`Terlalu banyak permintaan OTP. Coba lagi dalam ${fmt(rl.retryInSec)}.`);
      return false;
    }
    const { error } = await supabase.auth.signInWithOtp({ phone: full });
    if (error) { toast.error(error.message); return false; }
    recordAttempt(`otp-send:${full}`);
    persistCooldown(`otp:${full}`, OTP_COOLDOWN_SEC);
    setCooldown(OTP_COOLDOWN_SEC);
    toast.success("Kode OTP dikirim ke WhatsApp Anda");
    return true;
  };

  const checkAndProceed = async () => {
    if (!phone || phone.replace(/\D/g, "").length < 9) {
      return toast.error("Nomor WhatsApp tidak valid");
    }
    const full = normalizePhone(phone);
    setLoading(true);

    const { data: paid, error: rpcErr } = await supabase.rpc("is_whatsapp_paid", { _phone: full });
    if (rpcErr) { setLoading(false); return toast.error(rpcErr.message); }
    if (!paid) {
      setLoading(false);
      return toast.error("Nomor ini belum membayar formulir. Silakan daftar dulu.");
    }

    const { data: hasPwd, error: pwdErr } = await supabase.rpc("has_password_by_phone", { _phone: full });
    if (pwdErr) { setLoading(false); return toast.error(pwdErr.message); }

    if (hasPwd && !forceOtp) {
      setLoading(false);
      setStep("password");
      return;
    }

    const sent = await sendOtpFor(full);
    setLoading(false);
    if (sent) setStep("otp");
  };

  const resendOtp = async () => {
    if (!phone) return;
    setLoading(true);
    await sendOtpFor(normalizePhone(phone));
    setLoading(false);
  };

  const loginWithPassword = async () => {
    if (password.length < 6) return toast.error("Password minimal 6 karakter");
    const full = normalizePhone(phone);
    const rl = checkRateLimit(`pwd:${full}`, PWD_LOGIN_LIMIT);
    if (!rl.ok) return toast.error(`Terlalu banyak percobaan. Coba lagi dalam ${fmt(rl.retryInSec)}.`);

    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: phoneToEmail(full),
      password,
    });
    setLoading(false);
    if (error) {
      recordAttempt(`pwd:${full}`);
      return toast.error("Password salah. Coba lagi atau gunakan Lupa Password.");
    }
    resetAttempts(`pwd:${full}`);
    toast.success("Berhasil masuk");
    navigate("/formulir-spmb", { replace: true });
  };

  const verifyOtp = async () => {
    if (otp.length !== 6) return toast.error("Masukkan 6 digit OTP");
    const full = normalizePhone(phone);
    const rl = checkRateLimit(`otp-verify:${full}`, OTP_VERIFY_LIMIT);
    if (!rl.ok) return toast.error(`Terlalu banyak percobaan OTP. Coba lagi dalam ${fmt(rl.retryInSec)}.`);

    setLoading(true);
    const { error } = await supabase.auth.verifyOtp({ phone: full, token: otp, type: "sms" });
    setLoading(false);
    if (error) {
      recordAttempt(`otp-verify:${full}`);
      return toast.error(error.message);
    }
    resetAttempts(`otp-verify:${full}`);
    resetAttempts(`otp-send:${full}`);
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase.from("profiles").upsert(
        { id: user.id, phone_number: full },
        { onConflict: "id" }
      );
    }
    toast.success("Verifikasi berhasil. Silakan buat password.");
    navigate("/buat-password", { replace: true });
  };


  const forgotPassword = () => {
    setForceOtp(true);
    setStep("phone");
    toast.info("Masukkan nomor WhatsApp untuk menerima OTP reset password");
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 to-yellow-50 px-4 py-12">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="text-center">
          <div className="mx-auto w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center mb-2">
            {step === "phone" && <Phone className="w-7 h-7 text-emerald-700" />}
            {step === "password" && <Lock className="w-7 h-7 text-emerald-700" />}
            {step === "otp" && <ShieldCheck className="w-7 h-7 text-emerald-700" />}
          </div>
          <CardTitle className="text-2xl">Login SPMB</CardTitle>
          <CardDescription>
            {step === "phone" && "Khusus pendaftar yang sudah membayar formulir"}
            {step === "password" && `Masuk dengan password untuk ${normalizePhone(phone)}`}
            {step === "otp" && `Kami kirim OTP ke ${normalizePhone(phone)}`}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {step === "phone" && (
            <>
              <div className="flex items-start gap-2 p-3 rounded-lg bg-yellow-50 border border-yellow-200 text-xs text-yellow-900">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <p>Belum mendaftar? <Link to="/daftar-spmb" className="font-bold underline">Daftar dulu di sini</Link>.</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Nomor WhatsApp</Label>
                <Input id="phone" type="tel" placeholder="0812xxxxxxxx" value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="numeric" />
              </div>
              <Button onClick={checkAndProceed} disabled={loading} className="w-full">
                {loading ? "Memeriksa..." : forceOtp ? "Kirim OTP Reset" : "Lanjut"}
              </Button>
              {forceOtp && (
                <button type="button" onClick={() => setForceOtp(false)} className="text-xs text-muted-foreground hover:underline w-full text-center">
                  Batal reset password
                </button>
              )}
            </>
          )}

          {step === "password" && (
            <>
              <div className="space-y-2">
                <Label htmlFor="pwd">Password</Label>
                <div className="relative">
                  <Input
                    id="pwd"
                    type={showPassword ? "text" : "password"}
                    placeholder="Minimal 6 karakter"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute inset-y-0 right-0 px-3 flex items-center text-muted-foreground"
                    aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <Button onClick={loginWithPassword} disabled={loading} className="w-full">
                {loading ? "Memproses..." : "Masuk"}
              </Button>
              <div className="flex items-center justify-between text-sm">
                <button type="button" onClick={() => { setStep("phone"); setPassword(""); }} className="text-muted-foreground hover:underline">
                  Ubah nomor
                </button>
                <button type="button" onClick={forgotPassword} className="text-emerald-700 font-medium hover:underline inline-flex items-center gap-1">
                  <KeyRound className="w-3.5 h-3.5" /> Lupa Password / Login via OTP
                </button>
              </div>
            </>
          )}

          {step === "otp" && (
            <>
              <div className="space-y-2">
                <Label htmlFor="otp">Kode OTP (6 digit)</Label>
                <Input
                  id="otp"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="123456"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  className="tracking-[0.5em] text-center text-lg"
                />
              </div>
              <Button onClick={verifyOtp} disabled={loading} className="w-full">
                {loading ? "Memverifikasi..." : "Verifikasi"}
              </Button>
              <div className="flex items-center justify-between text-sm">
                <button type="button" onClick={() => setStep("phone")} className="text-muted-foreground hover:underline">
                  Ubah nomor
                </button>
                <button
                  type="button"
                  disabled={cooldown > 0 || loading}
                  onClick={resendOtp}
                  className="text-emerald-700 font-medium disabled:text-muted-foreground disabled:cursor-not-allowed hover:underline"
                >
                  {cooldown > 0 ? `Kirim ulang (${cooldown}s)` : "Kirim ulang OTP"}
                </button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </main>
  );
};

export default AuthSpmb;
