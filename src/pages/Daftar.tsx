import { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Users, Phone, Mail, CheckCircle, AlertCircle, ClipboardList, Loader2, LogIn, ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import SpmbLoginDialog from "@/components/spmb/SpmbLoginDialog";

const jenjangOptions = [
  { value: "mi", label: "Madrasah Ibtidaiyah (MI)", desc: "Kelas 1–6" },
  { value: "mts", label: "Madrasah Tsanawiyah (MTs)", desc: "Kelas 7–9" },
  { value: "ma", label: "Madrasah Aliyah (MA)", desc: "Kelas 10–12" },
];

const programOptions = [
  { value: "fullday", label: "Full Day" },
  { value: "boarding", label: "Boarding School" },
];

const steps = [
  { num: 1, title: "Daftar & Bayar Formulir", desc: "Isi data singkat lalu bayar biaya formulir pendaftaran" },
  { num: 2, title: "Login WA + OTP", desc: "Setelah pembayaran terverifikasi, login pakai nomor WhatsApp & kode OTP" },
  { num: 3, title: "Lengkapi Formulir & Seleksi", desc: "Isi formulir lengkap, unggah berkas, lalu ikuti tes & wawancara" },
  { num: 4, title: "Pengumuman & Daftar Ulang", desc: "Hasil seleksi via WhatsApp, lanjut daftar ulang" },
];

const Daftar = () => {
  const [formData, setFormData] = useState({
    namaAnak: "",
    tempatLahir: "",
    tanggalLahir: "",
    jenisKelamin: "",
    jenjang: "",
    program: "",
    asalSekolah: "",
    namaAyah: "",
    namaIbu: "",
    noHp: "",
    email: "",
    alamat: "",
    informasi: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const { toast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await supabase.from("registrations").insert({
        nama_anak: formData.namaAnak,
        tempat_lahir: formData.tempatLahir,
        tanggal_lahir: formData.tanggalLahir,
        jenis_kelamin: formData.jenisKelamin,
        jenjang: formData.jenjang,
        program: formData.program,
        asal_sekolah: formData.asalSekolah || null,
        nama_ayah: formData.namaAyah,
        nama_ibu: formData.namaIbu,
        no_hp: formData.noHp,
        email: formData.email || null,
        alamat: formData.alamat,
        informasi: formData.informasi || null,
      });
      if (error) throw error;
      setSubmitted(true);
      toast({ title: "Formulir terkirim!", description: "Tim kami akan segera menghubungi Anda." });
    } catch (err: any) {
      toast({ title: "Gagal mengirim", description: err.message || "Terjadi kesalahan. Silakan coba lagi.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <header className="bg-primary text-primary-foreground pt-32 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        </div>
        <div className="container mx-auto px-6 relative z-10 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent/20 border border-accent/30 rounded-full text-accent text-[10px] font-black uppercase tracking-widest mb-6"
          >
            <ClipboardList className="w-3 h-3" /> PPDB TA 2026/2027
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl lg:text-7xl font-black mb-6 tracking-tight leading-tight"
          >
            Pendaftaran <span className="text-accent">Santri Baru</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-primary-foreground/80 font-medium leading-relaxed text-balance"
          >
            Bergabunglah bersama keluarga besar Sekolah Cinta Ilmu. Isi formulir di bawah untuk memulai proses pendaftaran.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <button
              onClick={() => setLoginOpen(true)}
              className="px-6 py-3 bg-accent text-accent-foreground font-black rounded-2xl hover:-translate-y-0.5 transition-all shadow-xl uppercase tracking-widest text-xs flex items-center gap-2"
            >
              <LogIn className="w-4 h-4" /> Login SPMB (Sudah Terdaftar)
            </button>
            <a
              href="#form-pendaftaran"
              className="px-6 py-3 bg-primary-foreground/10 border-2 border-primary-foreground/30 text-primary-foreground font-black rounded-2xl hover:bg-primary-foreground/20 transition-all uppercase tracking-widest text-xs flex items-center gap-2"
            >
              Daftar Baru <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </header>

      {/* Banner Login SPMB ringkas */}
      <section className="bg-accent/10 border-b border-accent/20">
        <div className="container mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-5xl">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center shrink-0">
              <LogIn className="w-5 h-5 text-accent-foreground" />
            </div>
            <p className="text-sm font-medium text-foreground">
              <span className="font-black">Sudah mendaftar online?</span> Lanjutkan formulir Anda dengan login WhatsApp + OTP.
            </p>
          </div>
          <button
            onClick={() => setLoginOpen(true)}
            className="px-5 py-2.5 bg-primary text-primary-foreground font-black rounded-xl hover:opacity-90 transition-all text-xs uppercase tracking-widest flex items-center gap-2 shrink-0"
          >
            Login SPMB <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Alur Pendaftaran */}
      <section className="py-16 bg-secondary border-b border-border">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-black text-foreground text-center mb-12 tracking-tight">Alur Pendaftaran</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-background p-6 rounded-3xl border border-border text-center space-y-3"
              >
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center font-black text-lg mx-auto">
                  {step.num}
                </div>
                <h4 className="font-black text-foreground text-sm">{step.title}</h4>
                <p className="text-xs text-muted-foreground font-medium">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section id="form-pendaftaran" className="py-20">
        <div className="container mx-auto px-6 max-w-4xl">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-primary/5 border border-primary/20 rounded-[3rem] p-12 lg:p-20 text-center space-y-6"
            >
              <div className="w-20 h-20 bg-primary rounded-3xl flex items-center justify-center mx-auto">
                <CheckCircle className="w-10 h-10 text-primary-foreground" />
              </div>
              <h2 className="text-4xl font-black text-foreground tracking-tight">Formulir Terkirim!</h2>
              <p className="text-lg text-muted-foreground font-medium max-w-lg mx-auto">
                Terima kasih telah mendaftarkan putra/putri Anda. Tim kami akan menghubungi Anda dalam 1x24 jam melalui WhatsApp.
              </p>
              <div className="flex items-center justify-center gap-2 text-sm text-primary font-bold">
                <Phone className="w-4 h-4" />
                <span>Hubungi: (022) 123-4567</span>
              </div>
            </motion.div>
          ) : (
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-10"
            >
              {/* Data Calon Santri */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-black text-foreground">Data Calon Santri</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Nama Lengkap *</label>
                    <input name="namaAnak" value={formData.namaAnak} onChange={handleChange} required
                      className="w-full px-6 py-4 rounded-2xl border border-border bg-background text-foreground font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="Nama lengkap anak" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Jenis Kelamin *</label>
                    <select name="jenisKelamin" value={formData.jenisKelamin} onChange={handleChange} required
                      className="w-full px-6 py-4 rounded-2xl border border-border bg-background text-foreground font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all">
                      <option value="">Pilih</option>
                      <option value="laki-laki">Laki-laki</option>
                      <option value="perempuan">Perempuan</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Tempat Lahir *</label>
                    <input name="tempatLahir" value={formData.tempatLahir} onChange={handleChange} required
                      className="w-full px-6 py-4 rounded-2xl border border-border bg-background text-foreground font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="Kota kelahiran" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Tanggal Lahir *</label>
                    <input name="tanggalLahir" type="date" value={formData.tanggalLahir} onChange={handleChange} required
                      className="w-full px-6 py-4 rounded-2xl border border-border bg-background text-foreground font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Asal Sekolah</label>
                    <input name="asalSekolah" value={formData.asalSekolah} onChange={handleChange}
                      className="w-full px-6 py-4 rounded-2xl border border-border bg-background text-foreground font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="Nama sekolah sebelumnya" />
                  </div>
                </div>
              </div>

              {/* Pilihan Jenjang & Program */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
                    <ClipboardList className="w-5 h-5 text-accent-foreground" />
                  </div>
                  <h3 className="text-xl font-black text-foreground">Pilihan Jenjang & Program</h3>
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Jenjang Pendidikan *</label>
                  <div className="grid md:grid-cols-3 gap-4">
                    {jenjangOptions.map((j) => (
                      <label key={j.value}
                        className={`block p-6 rounded-2xl border-2 cursor-pointer transition-all ${formData.jenjang === j.value ? "border-primary bg-primary/5 shadow-lg" : "border-border hover:border-primary/30"}`}>
                        <input type="radio" name="jenjang" value={j.value} checked={formData.jenjang === j.value} onChange={handleChange} className="sr-only" />
                        <h4 className="font-black text-foreground text-sm">{j.label}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{j.desc}</p>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Program *</label>
                  <div className="grid md:grid-cols-2 gap-4">
                    {programOptions.map((p) => (
                      <label key={p.value}
                        className={`block p-6 rounded-2xl border-2 cursor-pointer transition-all ${formData.program === p.value ? "border-primary bg-primary/5 shadow-lg" : "border-border hover:border-primary/30"}`}>
                        <input type="radio" name="program" value={p.value} checked={formData.program === p.value} onChange={handleChange} className="sr-only" />
                        <h4 className="font-black text-foreground text-sm">{p.label}</h4>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Data Orang Tua */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                    <Users className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-black text-foreground">Data Orang Tua / Wali</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Nama Ayah *</label>
                    <input name="namaAyah" value={formData.namaAyah} onChange={handleChange} required
                      className="w-full px-6 py-4 rounded-2xl border border-border bg-background text-foreground font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="Nama lengkap ayah" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Nama Ibu *</label>
                    <input name="namaIbu" value={formData.namaIbu} onChange={handleChange} required
                      className="w-full px-6 py-4 rounded-2xl border border-border bg-background text-foreground font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="Nama lengkap ibu" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">No. WhatsApp *</label>
                    <input name="noHp" type="tel" value={formData.noHp} onChange={handleChange} required
                      className="w-full px-6 py-4 rounded-2xl border border-border bg-background text-foreground font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="08xxxxxxxxxx" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Email</label>
                    <input name="email" type="email" value={formData.email} onChange={handleChange}
                      className="w-full px-6 py-4 rounded-2xl border border-border bg-background text-foreground font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="email@contoh.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Alamat Lengkap *</label>
                  <textarea name="alamat" value={formData.alamat} onChange={handleChange} required rows={3}
                    className="w-full px-6 py-4 rounded-2xl border border-border bg-background text-foreground font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none" placeholder="Alamat rumah lengkap" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Dari mana mengetahui SCI?</label>
                  <select name="informasi" value={formData.informasi} onChange={handleChange}
                    className="w-full px-6 py-4 rounded-2xl border border-border bg-background text-foreground font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all">
                    <option value="">Pilih</option>
                    <option value="instagram">Instagram</option>
                    <option value="tiktok">TikTok</option>
                    <option value="youtube">YouTube</option>
                    <option value="teman">Rekomendasi Teman/Keluarga</option>
                    <option value="google">Google</option>
                    <option value="lainnya">Lainnya</option>
                  </select>
                </div>
              </div>

              {/* Info Box */}
              <div className="flex items-start gap-4 p-6 bg-accent/10 border border-accent/20 rounded-2xl">
                <AlertCircle className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                <p className="text-sm text-muted-foreground font-medium">
                  Pastikan nomor WhatsApp yang diisi aktif. Tim kami akan menghubungi Anda untuk konfirmasi pendaftaran dan jadwal tes seleksi.
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-5 bg-primary text-primary-foreground font-black rounded-2xl hover:opacity-90 transition-all shadow-xl uppercase tracking-widest text-sm flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Mengirim...</> : "Kirim Formulir Pendaftaran"}
              </button>
            </motion.form>
          )}
        </div>
      </section>

      {/* CTA WhatsApp */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="bg-primary rounded-[3rem] p-10 lg:p-16 text-primary-foreground text-center space-y-6 relative overflow-hidden shadow-2xl">
            <h2 className="text-3xl lg:text-5xl font-black tracking-tight">Butuh Bantuan?</h2>
            <p className="text-lg text-primary-foreground/80 font-medium max-w-2xl mx-auto">
              Hubungi tim PPDB kami untuk informasi lebih lanjut tentang proses pendaftaran dan biaya pendidikan.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-5 bg-primary-foreground text-primary font-black rounded-2xl hover:-translate-y-1 transition-all shadow-xl uppercase tracking-widest text-sm flex items-center gap-2"
              >
                <Phone className="w-5 h-5" /> WhatsApp Admin
              </a>
              <a
                href="mailto:ppdb@scibandung.sch.id"
                className="px-10 py-5 bg-primary-foreground/10 border-2 border-primary-foreground/30 text-primary-foreground font-black rounded-2xl hover:bg-primary-foreground/20 transition-all uppercase tracking-widest text-sm flex items-center gap-2"
              >
                <Mail className="w-5 h-5" /> Email PPDB
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <SpmbLoginDialog open={loginOpen} onOpenChange={setLoginOpen} />
    </div>
  );
};

export default Daftar;