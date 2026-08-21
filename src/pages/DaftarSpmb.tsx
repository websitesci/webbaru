import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Sparkles, ArrowRight, LogIn } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

const normalizePhone = (raw: string) => {
  let p = raw.replace(/\D/g, "");
  if (p.startsWith("0")) p = "62" + p.slice(1);
  if (!p.startsWith("62")) p = "62" + p;
  return "+" + p;
};

const DaftarSpmb = () => {
  const navigate = useNavigate();
  const [parentName, setParentName] = useState("");
  const [studentName, setStudentName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentName || !studentName || !whatsapp) {
      toast.error("Semua kolom wajib diisi");
      return;
    }
    if (whatsapp.replace(/\D/g, "").length < 9) {
      toast.error("Nomor WhatsApp tidak valid");
      return;
    }
    setLoading(true);
    const { error } = await supabase.from("spmb_leads").insert({
      parent_name: parentName,
      student_name: studentName,
      whatsapp_number: normalizePhone(whatsapp),
    });
    setLoading(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    navigate("/terima-kasih", { replace: true });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-20 bg-gradient-to-br from-emerald-50 via-background to-yellow-50">
        <div className="container mx-auto px-6 max-w-2xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[10px] font-black uppercase tracking-widest mb-4">
              <Sparkles className="w-3 h-3" /> Pendaftaran Awal SPMB TA 2026/2027
            </div>
            <h1 className="text-4xl lg:text-5xl font-black text-foreground tracking-tight mb-4">
              Daftarkan Putra/Putri Anda
            </h1>
            <p className="text-muted-foreground font-medium">
              Cukup 3 informasi untuk memulai. Tim kami akan mengirim langkah selanjutnya via WhatsApp.
            </p>
          </div>

          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle>Data Awal</CardTitle>
              <CardDescription>Pastikan nomor WhatsApp aktif.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="parent">Nama Orang Tua / Wali *</Label>
                  <Input id="parent" value={parentName} onChange={(e) => setParentName(e.target.value)} placeholder="Nama lengkap orang tua" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="student">Nama Calon Murid *</Label>
                  <Input id="student" value={studentName} onChange={(e) => setStudentName(e.target.value)} placeholder="Nama lengkap calon murid" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="wa">Nomor WhatsApp *</Label>
                  <Input id="wa" type="tel" inputMode="numeric" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} placeholder="0812xxxxxxxx" />
                </div>
                <Button type="submit" disabled={loading} className="w-full" size="lg">
                  {loading ? "Mengirim..." : <>Kirim Pendaftaran <ArrowRight className="w-4 h-4 ml-1" /></>}
                </Button>
              </form>

              <div className="mt-6 pt-6 border-t text-center">
                <p className="text-sm text-muted-foreground mb-2">Sudah membayar formulir?</p>
                <Link to="/auth-spmb" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline">
                  <LogIn className="w-4 h-4" /> Login dengan OTP WhatsApp
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default DaftarSpmb;
