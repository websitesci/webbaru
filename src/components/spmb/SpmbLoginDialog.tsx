import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { toast } from "sonner";
import { Phone, ShieldCheck } from "lucide-react";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const normalizePhone = (raw: string) => {
  let p = raw.replace(/\D/g, "");
  if (p.startsWith("0")) p = "62" + p.slice(1);
  if (!p.startsWith("62")) p = "62" + p;
  return "+" + p;
};

const SpmbLoginDialog = ({ open, onOpenChange }: Props) => {
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2>(1);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setInterval(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(t);
  }, [cooldown]);

  useEffect(() => {
    if (!open) {
      setStep(1);
      setOtp("");
      setLoading(false);
    }
  }, [open]);

  const sendOtp = async () => {
    if (!phone || phone.replace(/\D/g, "").length < 9) {
      toast.error("Nomor WhatsApp tidak valid");
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.signInWithOtp({ phone: normalizePhone(phone) });
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success("Kode OTP dikirim ke WhatsApp Anda");
    setStep(2);
    setCooldown(60);
  };

  const verifyOtp = async () => {
    if (otp.length !== 6) return toast.error("Masukkan 6 digit OTP");
    setLoading(true);
    const fullPhone = normalizePhone(phone);
    const { error } = await supabase.auth.verifyOtp({ phone: fullPhone, token: otp, type: "sms" });
    setLoading(false);
    if (error) return toast.error(error.message);
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase.from("profiles").upsert({ id: user.id, phone_number: fullPhone }, { onConflict: "id" });
    }
    toast.success("Berhasil masuk");
    onOpenChange(false);
    navigate("/formulir-spmb");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="text-center items-center">
          <div className="mx-auto w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-2">
            {step === 1 ? <Phone className="w-7 h-7 text-primary" /> : <ShieldCheck className="w-7 h-7 text-primary" />}
          </div>
          <DialogTitle className="text-2xl">Login SPMB</DialogTitle>
          <DialogDescription>
            {step === 1
              ? "Masuk dengan nomor WhatsApp orang tua untuk melanjutkan formulir online"
              : `Kami kirim OTP ke ${normalizePhone(phone)}`}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 pt-2">
          {step === 1 ? (
            <>
              <div className="space-y-2">
                <Label htmlFor="spmb-phone">Nomor WhatsApp</Label>
                <Input
                  id="spmb-phone"
                  type="tel"
                  inputMode="numeric"
                  placeholder="0812xxxxxxxx"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <Button onClick={sendOtp} disabled={loading} className="w-full">
                {loading ? "Mengirim..." : "Kirim OTP"}
              </Button>
            </>
          ) : (
            <>
              <div className="space-y-2">
                <Label htmlFor="spmb-otp">Kode OTP (6 digit)</Label>
                <Input
                  id="spmb-otp"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="123456"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  className="tracking-[0.5em] text-center text-lg"
                />
              </div>
              <Button onClick={verifyOtp} disabled={loading} className="w-full">
                {loading ? "Memverifikasi..." : "Verifikasi & Masuk"}
              </Button>
              <div className="flex items-center justify-between text-sm">
                <button type="button" onClick={() => setStep(1)} className="text-muted-foreground hover:underline">
                  Ubah nomor
                </button>
                <button
                  type="button"
                  disabled={cooldown > 0 || loading}
                  onClick={sendOtp}
                  className="text-primary font-medium disabled:text-muted-foreground disabled:cursor-not-allowed hover:underline"
                >
                  {cooldown > 0 ? `Kirim ulang (${cooldown}s)` : "Kirim ulang OTP"}
                </button>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SpmbLoginDialog;
