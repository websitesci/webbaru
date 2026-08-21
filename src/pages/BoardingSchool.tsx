import { useState, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Sparkles, ArrowRight, ShieldCheck, Clock, Moon, Home, BookOpen,
  Users, Mic, CheckCircle2, ChevronLeft, ChevronRight, Quote,
  BookMarked, MessageSquare, HelpCircle,
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    q: "Apakah anak saya harus sudah hafal Al-Qur'an sebelum masuk Boarding?",
    a: "Tidak. Kami menerima santri dari berbagai latar belakang hafalan. Yang lebih penting adalah kemauan belajar dan adab. Target hafalan kami adalah minimal 5 juz selama 3 tahun, dengan fokus pada kualitas tajwid dan makhraj — bukan kecepatan semata.",
  },
  {
    q: "Bagaimana aturan penggunaan gawai (HP) di asrama?",
    a: "Santri tidak diperkenankan membawa HP pribadi selama di asrama. Komunikasi dengan orang tua difasilitasi melalui musyrif/musyrifah pada jam yang ditentukan. Ini bagian dari komitmen kami menjaga lingkungan dari distraksi digital.",
  },
  {
    q: "Apakah Boarding cocok untuk anak yang belum pernah jauh dari orang tua?",
    a: "Bisa cocok, tapi butuh persiapan. Kami menganjurkan orang tua melatih kemandirian anak (tidur sendiri, mengatur barang pribadi, menyelesaikan tugas mandiri) minimal 6 bulan sebelum masuk. Tahun pertama adalah masa adaptasi yang menantang.",
  },
  {
    q: "Berapa kali orang tua bisa menjenguk dalam sebulan?",
    a: "Jadwal kunjungan diatur agar tidak mengganggu ritme belajar santri — umumnya 1-2 kali per bulan pada hari yang ditentukan. Detail lengkap akan disampaikan saat orientasi.",
  },
  {
    q: "Apa yang terjadi jika anak saya sulit beradaptasi atau ingin pulang?",
    a: "Kami memiliki musyrif/musyrifah yang mendampingi secara personal. Jika kesulitan adaptasi berkelanjutan, kami berkomunikasi terbuka dengan orang tua untuk mencari solusi terbaik — termasuk kemungkinan kembali ke jalur Full Day School jika dirasa lebih sesuai.",
  },
  {
    q: "Bagaimana sekolah menangani konflik antar santri atau bullying?",
    a: "Kami memiliki SOP penanganan konflik dengan pendekatan tarbiyah (mendidik), bukan sekadar menghukum. Setiap kasus ditelaah, melibatkan kedua pihak dan orang tua, dengan tujuan pemulihan hubungan dan pembelajaran adab.",
  },
  {
    q: "Apakah saya bisa menelepon anak setiap hari?",
    a: "Tidak setiap hari. Untuk menjaga fokus belajar dan kemandirian santri, komunikasi orang tua-anak dijadwalkan pada hari dan jam tertentu. Hal ini awalnya berat, tapi terbukti membantu kematangan emosi santri.",
  },
  {
    q: "Bagaimana jika anak sakit atau butuh penanganan medis?",
    a: "Kami memiliki ruang kesehatan dan kerja sama dengan klinik/rumah sakit terdekat. Untuk kondisi serius, orang tua langsung dihubungi dan dilibatkan dalam keputusan medis.",
  },
];
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import boardingImage from "@/assets/boarding-life.jpg";
import boardingBefore from "@/assets/boarding-before.jpg";
import boardingAfter from "@/assets/boarding-after.jpg";




/* ── Keunggulan cards ── */
const advantages = [
  { icon: Clock, title: "Pembinaan Karakter 24/7", desc: "Santri berada dalam pengawasan dan bimbingan karakter tanpa henti, memastikan Adab Nabawi menjadi gaya hidup harian.", color: "text-primary", bgColor: "bg-primary/10" },
  { icon: Moon, title: "Tahajud & Qiyamul Lail", desc: "Pembiasaan shalat malam berjamaah untuk membangun spiritualitas yang kuat dan ketenangan jiwa dalam menuntut ilmu.", color: "text-blue-600", bgColor: "bg-blue-50" },
  { icon: Home, title: "Fasilitas Asrama Modern", desc: "Lingkungan asrama ber-AC yang nyaman dengan desain ergonomis, menciptakan atmosfer istirahat yang berkualitas.", color: "text-orange-600", bgColor: "bg-orange-50" },
  { icon: BookOpen, title: "Bimbingan Tahfidz Intensif", desc: "Pendampingan khusus satu-lawan-satu dengan target minimal 5 juz selama 3 tahun, memastikan hafalan lancar, benar makhrajnya, dan mutqin.", color: "text-purple-600", bgColor: "bg-purple-50" },
  { icon: Users, title: "Ratio Guru & Santri Ideal", desc: "Kami menerapkan rasio 1:10 untuk memastikan setiap santri mendapatkan perhatian mendalam dan pendampingan personal.", color: "text-indigo-600", bgColor: "bg-indigo-50" },
  { icon: Mic, title: "Program Public Speaking", desc: "Melatih kepercayaan diri santri untuk berdakwah secara lisan dan digital, menguasai retorika yang persuasif dan beradab.", color: "text-accent-foreground", bgColor: "bg-accent/20" },
];

/* ── Timeline ── */
const schedule = [
  { time: "04.00 - 06.00", title: "Spiritual Awakening", desc: "Qiyamul Lail, Shalat Subuh berjamaah, dan Jiyadah Tahfidz pagi.", dotColor: "bg-primary" },
  { time: "07.00 - 07.30", title: "Morning Devotion", desc: "Pembiasaan Shalat Dhuha dan tadarus surat pilihan pagi.", dotColor: "bg-accent" },
  { time: "07.30 - 14.00", title: "Academic & Leadership", desc: "Pembelajaran formal dan sesi intensif Public Speaking.", dotColor: "bg-blue-600" },
  { time: "14.00 - 15.00", title: "Rest Period (Qailullah)", desc: "Waktunya tidur siang untuk pemulihan fokus santri.", dotColor: "bg-muted-foreground" },
  { time: "19.30 - 21.00", title: "Deep Knowledge", desc: "Pendalaman Kitab Kuning dan belajar mandiri terstruktur.", dotColor: "bg-purple-600" },
];

/* ── Comparison Slider ── */
const ComparisonSlider = () => {
  const [value, setValue] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    setValue(pct);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[400px] lg:h-[600px] overflow-hidden rounded-[3.5rem] shadow-2xl select-none cursor-ew-resize"
      onMouseMove={(e) => e.buttons === 1 && handleMove(e.clientX)}
      onTouchMove={(e) => handleMove(e.touches[0].clientX)}
    >
      {/* After */}
      <div className="absolute inset-0 z-[1]">
        <img src={boardingAfter} alt="Santri setelah di SCI" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/30" />
        <div className="absolute top-6 right-6 lg:top-10 lg:right-10 bg-accent text-accent-foreground px-6 py-3 rounded-full font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl z-20">Hasil di SCI</div>
        <div className="absolute bottom-6 right-6 lg:bottom-10 lg:right-10 text-right z-10 bg-foreground/40 backdrop-blur-md p-6 lg:p-8 rounded-[2rem] text-primary-foreground max-w-md border border-primary-foreground/10">
          <h5 className="text-xl lg:text-2xl font-black mb-2 uppercase">Generasi Beradab</h5>
          <p className="text-sm font-medium opacity-90 leading-relaxed">Santri yang percaya diri, bersahabat dengan Al-Quran dan memiliki kesadaran beribadah.</p>
        </div>
      </div>
      {/* Before */}
      <div className="absolute inset-0 z-[2] overflow-hidden" style={{ width: `${value}%`, borderRight: "4px solid hsl(var(--accent))" }}>
        <img src={boardingBefore} alt="Kondisi sebelum masuk boarding" className="w-full h-full object-cover" style={{ width: containerRef.current?.offsetWidth || '100%', maxWidth: 'none' }} />
        <div className="absolute inset-0 bg-foreground/20" />
        <div className="absolute top-6 left-6 lg:top-10 lg:left-10 bg-foreground text-background px-6 py-3 rounded-full font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl z-20">Kondisi Awal</div>
        <div className="absolute bottom-6 left-6 lg:bottom-10 lg:left-10 text-left z-10 bg-foreground/40 backdrop-blur-md p-6 lg:p-8 rounded-[2rem] text-primary-foreground max-w-md border border-primary-foreground/10">
          <h5 className="text-xl lg:text-2xl font-black mb-2 uppercase">Digital Fatigue</h5>
          <p className="text-sm font-medium opacity-80 leading-relaxed">Anak yang terlihat lelah, kurang fokus, dan terpaku pada layar smartphone sepanjang hari.</p>
        </div>
      </div>
      {/* Handle */}
      <div className="absolute top-0 bottom-0 z-10 w-1 bg-accent pointer-events-none" style={{ left: `${value}%`, transform: "translateX(-50%)" }}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-accent rounded-full flex items-center justify-center shadow-xl text-accent-foreground">
          <ChevronLeft className="w-4 h-4" /><ChevronRight className="w-4 h-4" />
        </div>
      </div>
      <input
        type="range" min={0} max={100} value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        className="absolute inset-0 z-20 opacity-0 cursor-ew-resize"
      />
    </div>
  );
};

/* ── Main Page ── */
const BoardingSchool = () => {
  return (
    <div className="overflow-x-hidden">
      <Navbar />

      {/* 1. HERO */}
      <header className="relative min-h-[90vh] flex items-center bg-primary text-primary-foreground pt-24 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div
              className="lg:w-3/5 space-y-8"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent/20 border border-accent/30 rounded-full text-accent text-[10px] font-black uppercase tracking-widest">
                <Sparkles className="w-4 h-4" /> Pusat Adab & Akselerasi Tahfidz Qur'ani
              </div>
              <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight text-balance">
                Membangun Karakter <span className="text-accent">Pemimpin</span> di Era Digital
              </h1>
              <p className="text-xl max-w-2xl leading-relaxed font-medium opacity-90">
                Ekosistem Boarding School yang memadukan Adab Nabawi dengan kecakapan teknologi masa depan. Rumah kedua bagi pertumbuhan spiritual santri.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/daftar"
                  className="px-10 py-5 bg-accent text-accent-foreground font-black rounded-2xl transition-all hover:-translate-y-1 shadow-xl flex items-center gap-2"
                >
                  Daftar Sekarang <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              className="lg:w-2/5 relative w-full"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="relative w-full aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl border-4 border-primary-foreground/5">
                <img src={boardingImage} alt="Kehidupan boarding school SCI Bandung" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                <div className="absolute top-10 right-10 bg-background px-6 py-4 rounded-full shadow-xl flex items-center gap-3 animate-[elegantFloat_3.2s_ease-in-out_infinite] z-20">
                  <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center text-primary">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="text-foreground font-black text-lg tracking-tight">#LifeAtBoarding</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* 2. FASILITAS PENDUKUNG */}
      <section className="py-20 bg-secondary border-b border-border">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
            <h2 className="text-3xl lg:text-4xl font-black text-foreground tracking-tight">Fasilitas Pendukung Asrama</h2>
            <p className="text-base text-muted-foreground font-medium">Lingkungan yang dirancang untuk mendukung ibadah, belajar, dan istirahat santri.</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Home, label: "Asrama ber-AC" },
              { icon: BookOpen, label: "Ruang Tahfidz" },
              { icon: Users, label: "Mesjid & Aula" },
              { icon: Moon, label: "Innovation Hub" },
            ].map((f) => (
              <div key={f.label} className="flex flex-col items-center gap-3 p-6 bg-background rounded-3xl border border-border text-center">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center">
                  <f.icon className="w-6 h-6" />
                </div>
                <span className="font-black text-sm text-foreground">{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. VISUAL TRANSFORMASI */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 text-center">
          <motion.div className="max-w-3xl mx-auto mb-16 space-y-4" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl lg:text-6xl font-black text-foreground tracking-tight">Bukti Nyata Perubahan</h2>
            <p className="text-lg text-muted-foreground font-medium">Lihat bagaimana ekosistem asrama kami mengubah kebiasaan santri secara signifikan.</p>
          </motion.div>
          <div className="max-w-6xl mx-auto">
            <ComparisonSlider />
          </div>
        </div>
      </section>

      {/* 4. KEUNGGULAN BOARDING */}
      <section className="py-32 bg-secondary">
        <div className="container mx-auto px-6">
          <motion.div className="max-w-4xl mx-auto text-center mb-20 space-y-6" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl lg:text-6xl font-black text-foreground tracking-tight leading-tight">Mengapa Memilih Boarding SCI?</h2>
            <p className="text-xl text-muted-foreground font-medium">Ekosistem pendidikan yang didesain khusus untuk mendukung transformasi karakter dan prestasi nyata santri melalui pendampingan intensif.</p>
            <div className="flex justify-center items-center gap-3 text-primary font-black text-sm uppercase tracking-widest">
              <CheckCircle2 className="w-5 h-5" /> Fokus Pembinaan Adab & Kemandirian Santri
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {advantages.map((a, i) => (
              <motion.div
                key={a.title}
                className="p-10 bg-background rounded-[3rem] border border-border hover:-translate-y-2 hover:shadow-xl transition-all duration-300 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className={`w-14 h-14 ${a.bgColor} rounded-2xl flex items-center justify-center mb-8 ${a.color} group-hover:bg-primary group-hover:text-primary-foreground transition-all`}>
                  <a.icon className="w-7 h-7" />
                </div>
                <h4 className="font-black text-xl mb-3 text-foreground">{a.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed font-medium">{a.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DAILY SCHEDULE + LEAD MAGNET SIDE BY SIDE */}
      <section className="py-32 bg-background">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            {/* Left: Daily Schedule */}
            <div className="lg:w-1/2">
              <motion.div className="mb-16 space-y-4" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="text-4xl lg:text-5xl font-black text-foreground tracking-tight">Agenda Harian Santri</h2>
                <p className="text-lg text-muted-foreground font-medium">Membangun kebiasaan produktif mulai dari fajar hingga malam hari.</p>
              </motion.div>
              <div className="relative pl-12 space-y-12">
                <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-border" />
                {schedule.map((s, i) => (
                  <motion.div
                    key={s.title}
                    className="relative"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className={`absolute -left-[28px] top-0 w-6 h-6 rounded-full ${s.dotColor} border-4 border-background shadow-md`} />
                    <div className="space-y-2">
                      <span className={`font-black text-xs uppercase tracking-[0.3em] ${s.dotColor === "bg-primary" ? "text-primary" : s.dotColor === "bg-accent" ? "text-accent-foreground" : s.dotColor === "bg-blue-600" ? "text-blue-600" : s.dotColor === "bg-purple-600" ? "text-purple-600" : "text-muted-foreground"}`}>
                        {s.time}
                      </span>
                      <h4 className="text-2xl font-black text-foreground">{s.title}</h4>
                      <p className="text-muted-foreground text-sm font-medium">{s.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right: Lead Magnet E-Book */}
            <div className="lg:w-1/2 lg:sticky lg:top-32">
              <motion.div
                className="bg-primary rounded-[3rem] p-10 lg:p-12 text-primary-foreground relative overflow-hidden shadow-2xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="space-y-8">
                  <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center text-accent-foreground shadow-xl">
                    <BookMarked className="w-8 h-8" />
                  </div>
                  <h3 className="text-3xl lg:text-4xl font-black tracking-tight leading-tight">Gratis: E-Book Panduan Memilih Boarding School</h3>
                  <p className="text-base font-medium opacity-90">Dapatkan wawasan mendalam apa saja yang harus dipersiapkan sebelum anak masuk asrama.</p>
                </div>
                <div className="mt-8 bg-primary-foreground/10 p-8 rounded-[2rem] border border-primary-foreground/20 space-y-5">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.3em] opacity-80">Nomor WhatsApp Aktif</label>
                    <input
                      type="text"
                      placeholder="Masukkan Nomor WA Anda"
                      className="w-full px-6 py-4 rounded-xl bg-primary-foreground/5 border border-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/40 font-bold outline-none focus:bg-primary-foreground/20 transition-all"
                    />
                  </div>
                  <button className="w-full py-4 bg-accent text-accent-foreground font-black rounded-xl hover:opacity-90 transition-all shadow-xl uppercase tracking-widest text-sm">
                    Unduh E-Book Sekarang
                  </button>
                </div>
                <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-primary/50 rounded-full blur-[100px] opacity-20" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 6.5. SPIRITUAL WISDOM */}
      <section className="py-24 bg-background overflow-hidden relative text-center">
        <div className="container mx-auto px-6 relative z-10">
          <motion.div className="max-w-4xl mx-auto text-center space-y-10" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <Quote className="w-12 h-12 text-primary/20 mx-auto" />
            <div className="space-y-6">
              <p className="font-serif text-4xl md:text-5xl text-primary leading-loose" dir="rtl">
                تَعَلَّمُوا العِلْمَ فِي الصِّغَرِ كَالنَّقْشِ عَلَى الحَجَرِ
              </p>
              <div className="space-y-4">
                <p className="text-2xl md:text-3xl font-black text-foreground tracking-tight leading-relaxed italic">
                  "Belajar di waktu kecil bagaikan mengukir di atas batu."
                </p>
                <p className="text-sm font-bold text-muted-foreground uppercase tracking-[0.3em]">
                  — Hikmah Ulama (Mahfuzhat)
                </p>
              </div>
            </div>
            <div className="pt-10 border-t border-border max-w-2xl mx-auto">
              <p className="text-muted-foreground font-medium leading-relaxed">
                Usia remaja adalah masa emas untuk menanamkan nilai-nilai agama. Pembentukan karakter yang kokoh di masa muda akan menjadi fondasi yang tak tergoyahkan hingga mereka dewasa nanti.
              </p>
            </div>
          </motion.div>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -z-10" />
      </section>

      {/* 6.6 FAQ */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6">
          <motion.div className="max-w-3xl mx-auto text-center mb-16 space-y-4" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 rounded-full text-primary text-[10px] font-black uppercase tracking-widest">
              <HelpCircle className="w-4 h-4" /> Pertanyaan yang Sering Diajukan
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-foreground tracking-tight">Jawaban Jujur untuk Pertanyaan Penting</h2>
            <p className="text-lg text-muted-foreground font-medium">Kami percaya keputusan terbaik lahir dari informasi yang transparan. Berikut hal-hal yang sering ditanyakan calon orang tua santri.</p>
          </motion.div>
          <div className="max-w-3xl mx-auto bg-background rounded-[2.5rem] p-8 lg:p-12 border border-border shadow-sm">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="border-border">
                  <AccordionTrigger className="text-left font-black text-base lg:text-lg text-foreground hover:no-underline py-5">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground font-medium leading-relaxed text-base pb-5">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section id="pendaftaran" className="py-32 container mx-auto px-6">
        <motion.div
          className="bg-primary rounded-[4rem] p-10 lg:p-20 text-primary-foreground relative overflow-hidden shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="lg:w-3/5 space-y-8">
            <div className="inline-block px-5 py-2 bg-destructive text-destructive-foreground rounded-full text-[10px] font-black uppercase tracking-widest animate-pulse">
              Sisa 5 Slot Lagi!
            </div>
            <h2 className="text-4xl lg:text-7xl font-black tracking-tight leading-tight">Wujudkan Masa Depan yang Lebih Baik</h2>
            <p className="text-xl font-medium max-w-2xl opacity-90 leading-relaxed">
              Pendaftaran Boarding School TA 2026/2027 hampir penuh. Amankan tempat untuk putra-putri Anda hari ini.
            </p>
            <div className="max-w-md">
              <div className="flex justify-between text-xs font-black uppercase tracking-widest mb-3 opacity-80">
                <span>Pendaftar Masuk</span>
                <span>Kuota Terisi: 15/20</span>
              </div>
              <div className="w-full h-4 bg-primary-foreground/10 rounded-full overflow-hidden shadow-inner">
                <motion.div
                  className="h-full bg-accent rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: "75%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 2.5, ease: [0.4, 0, 0.2, 1] }}
                />
              </div>
            </div>
          </div>
          <div className="lg:w-2/5 flex flex-col gap-4 w-full">
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full px-12 py-6 bg-background text-foreground font-black rounded-[2.5rem] hover:-translate-y-1 transition-all shadow-xl uppercase tracking-widest text-sm flex items-center justify-center gap-3"
            >
              <MessageSquare className="w-5 h-5" /> Konsultasi via WhatsApp
            </a>
            <button className="w-full px-12 py-6 bg-primary-foreground/10 border-2 border-primary-foreground/30 text-primary-foreground font-black rounded-[2.5rem] hover:bg-primary-foreground/20 transition-all uppercase tracking-widest text-sm shadow-inner">
              Unduh Brosur Lengkap
            </button>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
};

export default BoardingSchool;
