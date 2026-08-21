import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, Instagram, Youtube, Music2, MessageCircle, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

const contactInfo = [
  { icon: MapPin, label: "Alamat", value: "Jl. Raya Laswi No. 316, Kel. Wargamekar, Kec. Baleendah, Bandung 40375", color: "bg-primary" },
  { icon: Phone, label: "Telepon", value: "0811-2332-316", href: "https://wa.me/628112332316", color: "bg-accent" },
  { icon: Mail, label: "Email", value: "cintailmu.sch.id", href: "mailto:sekolah@cintailmu.sch.id", color: "bg-primary" },
  { icon: Clock, label: "Jam Operasional", value: "Senin – Jum'at: 07.00 – 16.00 WIB", color: "bg-accent" },
];

const socialLinks = [
  { icon: Instagram, label: "Instagram", handle: "@sekolah_cintailmu", href: "https://www.instagram.com/sekolah_cintailmu?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" },
  { icon: Youtube, label: "YouTube", handle: "Sekolah Cinta Ilmu", href: "https://youtube.com/@sekolah_cintailmu?si=u3GBpvdQHijgMu0g" },
  { icon: Music2, label: "TikTok", handle: "@pesantren_cintailmu", href: "https://www.tiktok.com/@pesantren_cintailmu?is_from_webapp=1&sender_device=pc" },
];

const Kontak = () => {
  const [formData, setFormData] = useState({ nama: "", email: "", subjek: "", pesan: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await supabase.from("contact_messages").insert({
        nama: formData.nama,
        email: formData.email,
        subjek: formData.subjek,
        pesan: formData.pesan,
      });
      if (error) throw error;
      setSubmitted(true);
      toast({ title: "Pesan terkirim!", description: "Tim kami akan merespons dalam 1x24 jam." });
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
            <MessageCircle className="w-3 h-3" /> Hubungi Kami
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl lg:text-7xl font-black mb-6 tracking-tight leading-tight"
          >
            Kami Siap <span className="text-accent">Membantu</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-primary-foreground/80 font-medium leading-relaxed text-balance"
          >
            Punya pertanyaan tentang program pendidikan kami? Jangan ragu untuk menghubungi tim Sekolah Cinta Ilmu.
          </motion.p>
        </div>
      </header>

      {/* Contact Info Cards */}
      <section className="py-16 bg-secondary border-b border-border">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, i) => (
              <motion.div
                key={info.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-background p-8 rounded-3xl border border-border text-center space-y-4 hover:-translate-y-1 transition-all"
              >
                <div className={`w-14 h-14 ${info.color} rounded-2xl flex items-center justify-center mx-auto ${info.color === 'bg-accent' ? 'text-accent-foreground' : 'text-primary-foreground'}`}>
                  <info.icon className="w-6 h-6" />
                </div>
                <h4 className="font-black text-foreground text-sm uppercase tracking-widest">{info.label}</h4>
                {info.href ? (
                  <a href={info.href} className="text-sm text-primary font-bold hover:underline block">{info.value}</a>
                ) : (
                  <p className="text-sm text-muted-foreground font-medium">{info.value}</p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form & Map */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-black text-foreground mb-2 tracking-tight">Kirim Pesan</h2>
              <p className="text-muted-foreground font-medium mb-8">Isi formulir di bawah dan kami akan membalas secepatnya.</p>

              {submitted ? (
                <div className="bg-primary/5 border border-primary/20 rounded-3xl p-12 text-center space-y-4">
                  <CheckCircle className="w-16 h-16 text-primary mx-auto" />
                  <h3 className="text-2xl font-black text-foreground">Pesan Terkirim!</h3>
                  <p className="text-muted-foreground font-medium">Terima kasih telah menghubungi kami. Tim SCI akan merespons dalam 1x24 jam.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Nama Lengkap *</label>
                      <input name="nama" value={formData.nama} onChange={handleChange} required
                        className="w-full px-6 py-4 rounded-2xl border border-border bg-background text-foreground font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="Nama Anda" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Email *</label>
                      <input name="email" type="email" value={formData.email} onChange={handleChange} required
                        className="w-full px-6 py-4 rounded-2xl border border-border bg-background text-foreground font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="email@contoh.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Subjek *</label>
                    <select name="subjek" value={formData.subjek} onChange={handleChange} required
                      className="w-full px-6 py-4 rounded-2xl border border-border bg-background text-foreground font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all">
                      <option value="">Pilih subjek</option>
                      <option value="ppdb">Pendaftaran (PPDB)</option>
                      <option value="akademik">Informasi Akademik</option>
                      <option value="boarding">Boarding School</option>
                      <option value="kerjasama">Kerjasama</option>
                      <option value="lainnya">Lainnya</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Pesan *</label>
                    <textarea name="pesan" value={formData.pesan} onChange={handleChange} required rows={5}
                      className="w-full px-6 py-4 rounded-2xl border border-border bg-background text-foreground font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none" placeholder="Tulis pesan Anda..." />
                  </div>
                  <button type="submit" disabled={loading} className="w-full py-5 bg-primary text-primary-foreground font-black rounded-2xl hover:opacity-90 transition-all shadow-xl uppercase tracking-widest text-sm flex items-center justify-center gap-2 disabled:opacity-60">
                    {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Mengirim...</> : <><Send className="w-4 h-4" /> Kirim Pesan</>}
                  </button>
                </form>
              )}
            </motion.div>

            {/* Map & Social */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="rounded-3xl overflow-hidden border border-border shadow-lg h-[400px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7342.317871408416!2d107.67412360163401!3d-7.02083143991851!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68c1e30d48a51f%3A0xc9f09d41580cd2c5!2sPesantren%20Cinta%20Ilmu!5e1!3m2!1sid!2sid!4v1782269934660!5m2!1sid!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Lokasi Sekolah Cinta Ilmu"
                />
              </div>

              {/* Social Media */}
              <div className="bg-secondary p-8 rounded-3xl border border-border space-y-6">
                <h3 className="font-black text-foreground text-lg">Media Sosial</h3>
                <div className="space-y-4">
                  {socialLinks.map((social) => (
                    <a key={social.label} href={social.href}
                      className="flex items-center gap-4 p-4 rounded-2xl bg-background border border-border hover:-translate-y-0.5 hover:shadow-md transition-all">
                      <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground">
                        <social.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-black text-foreground text-sm">{social.label}</p>
                        <p className="text-xs text-muted-foreground font-medium">{social.handle}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/628112332316"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-5 bg-primary text-primary-foreground font-black rounded-2xl hover:opacity-90 transition-all shadow-xl uppercase tracking-widest text-sm text-center"
              >
                💬 Chat WhatsApp Langsung
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Kontak;
