import { useState } from "react";
import { ArrowRight, ShieldCheck, Users, CheckCircle2, BookOpen, Palette, Trophy, Quote, ChevronLeft, ChevronRight, MessageCircle, Download, TrendingUp, Leaf, Wrench, Heart, Brain } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import mtsHero from "@/assets/banner_mts.webp";
import mtsLeadership from "@/assets/mts-leadership.jpg";
import mtsCalligraphy from "@/assets/mts-calligraphy.jpg";
import mtsScienceProject from "@/assets/mts-science-project.jpg";
import mtsSunnahSports from "@/assets/mts-sunnah-sports.jpg";
import testimoniDrAhmad from "@/assets/testimoni-dr-ahmad.jpg";
import testimoniIbuRatna from "@/assets/testimoni-ibu-ratna.jpg";
import testimoniBpkGunawan from "@/assets/testimoni-bpk-gunawan.jpg";
import testimoniIbuMega from "@/assets/testimoni-ibu-mega.jpg";
import testimoniBpkIrfan from "@/assets/testimoni-bpk-irfan.jpg";

const testimonials = [
  {
    quote: "Anak saya dulu sangat pemalu. Di MTs SCI, berkat program public speaking dan lingkungan boarding-nya, sekarang dia jauh lebih percaya diri dan sopan.",
    name: "Dr. Ahmad Fauzi",
    role: "Akademisi",
    image: testimoniDrAhmad,
    bg: "bg-sci-emerald-light",
    border: "border-primary/20",
    color: "text-primary",
  },
  {
    quote: "Program Tahfidz Acceleration-nya sangat adaptif. Anak saya tidak merasa terbebani walau targetnya tinggi, karena didampingi dengan sangat sabar.",
    name: "Ibu Ratna Sari",
    role: "Orang Tua Santri",
    image: testimoniIbuRatna,
    bg: "bg-sci-blue",
    border: "border-blue-300",
    color: "text-blue-600",
  },
  {
    quote: "Sebagai psikolog, saya melihat pendekatan SEL di sini sangat matang. Anak dibimbing untuk mengelola emosi dan percaya diri sejak dini.",
    name: "Bpk. Gunawan, M.Psi.",
    role: "Psikolog Anak",
    image: testimoniBpkGunawan,
    bg: "bg-sci-orange",
    border: "border-orange-300",
    color: "text-orange-600",
  },
  {
    quote: "Saya kagum dengan kedisiplinan dan adab anak saya setelah setahun di MTs SCI. Lingkungan boarding-nya benar-benar membentuk karakter islami yang kuat.",
    name: "Ibu Mega Puspita",
    role: "Wiraswasta",
    image: testimoniIbuMega,
    bg: "bg-purple-50",
    border: "border-purple-300",
    color: "text-purple-600",
  },
  {
    quote: "Kurikulum yang mengintegrasikan sains dan Al-Qur'an sangat tepat. Anak saya jadi punya fondasi keilmuan yang seimbang antara dunia dan akhirat.",
    name: "Bpk. Irfan Hakim, S.T.",
    role: "Insinyur",
    image: testimoniBpkIrfan,
    bg: "bg-teal-50",
    border: "border-teal-300",
    color: "text-teal-600",
  },
];

const MadrasahTsanawiyah = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <div className="overflow-x-hidden">
      <Navbar />

      {/* 1. HERO */}
      <section className="relative min-h-[90vh] flex items-center bg-primary pt-24 pb-20 lg:pt-32 lg:pb-32 overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div
              className="lg:w-3/5 space-y-8"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent/20 border border-accent/30 rounded-full text-accent text-sm font-bold">
                <ShieldCheck className="w-4 h-4" /> Menavigasi Masa Remaja dengan Al-Qur'an
              </div>
              <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight text-primary-foreground">
                Mencetak Generasi yang <span className="text-accent">Sehat, Cerdas</span> & Inspiratif
              </h1>
              <p className="text-xl text-primary-foreground/80 max-w-2xl leading-relaxed font-medium">
                MTs Sekolah Cinta Ilmu dibangun untuk memfasilitasi siswa di usia remaja agar menjadi generasi yang terbiasa menghafal Al-Quran.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <button className="px-10 py-5 bg-accent hover:bg-accent/90 text-accent-foreground font-black rounded-2xl transition-all shadow-xl flex items-center gap-2">
                  Daftar MTs Sekarang <ArrowRight className="w-5 h-5" />
                </button>
                <button className="px-10 py-5 bg-primary-foreground/10 hover:bg-primary-foreground/20 backdrop-blur-md border border-primary-foreground/20 font-bold rounded-2xl transition-all text-primary-foreground">
                  Lihat Fasilitas Boarding
                </button>
              </div>
            </motion.div>

            <motion.div
              className="lg:w-2/5 relative w-full h-[500px]"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className="relative w-full h-full rounded-[4rem] overflow-hidden shadow-2xl border-2 border-primary-foreground/5 -rotate-2 hover:rotate-0 transition-transform duration-700">
                <img src={mtsHero} alt="Santri MTs SCI di laboratorium" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                <div className="absolute top-10 right-10 bg-background px-6 py-4 rounded-full shadow-xl flex items-center gap-3 animate-elegant-float z-20">
                  <div className="w-10 h-10 bg-sci-emerald-light rounded-xl flex items-center justify-center text-primary shadow-sm">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="text-foreground font-black text-lg tracking-tight">#GenerasiTangguh</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. CORE VALUES */}
      <section className="py-12 bg-secondary border-b border-border">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-20 opacity-60">
            {[
              { icon: BookOpen, label: "Al-Qur'an & Akhlak", color: "text-primary" },
              { icon: Wrench, label: "Aplikatif Skills", color: "text-blue-600" },
              { icon: Heart, label: "Social Emotional", color: "text-destructive" },
              { icon: Leaf, label: "Adiwiyata", color: "text-primary" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3 font-black text-xl tracking-tighter text-foreground">
                <item.icon className={`w-6 h-6 ${item.color}`} /> {item.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PROGRAM UNGGULAN */}
      <section className="py-32 container mx-auto px-6">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-20 space-y-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-6xl font-black text-foreground tracking-tight">Pilar Pendidikan MTs</h2>
          <p className="text-lg text-muted-foreground font-medium">Empat pilar yang menyeimbangkan iman, ilmu, karakter, dan kepedulian lingkungan.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {[
            {
              icon: BookOpen,
              title: "Al-Qur'an & Akhlak",
              desc: "Akhlak menjadi PR besar untuk bangsa Indonesia saat ini, maka di sekolah anak-anak diberikan bekal dan pembiasaan yang merujuk kepada Al-Qur'an sebagai kaca mata dalam berakhlak",
              badge: "Target Mondok: 5 Juz",
              iconHoverBg: "group-hover:bg-primary group-hover:text-primary-foreground",
              badgeColor: "text-primary",
            },
            {
              icon: Wrench,
              title: "Project Based Learning",
              desc: "Pembelajaran berbasis proyek lintas mata pelajaran: santri menyelesaikan tantangan nyata melalui riset, kolaborasi tim, dan presentasi karya berbasis STEAM.",
              badge: "STEAM • Literasi • TIK",
              iconHoverBg: "group-hover:bg-blue-600 group-hover:text-primary-foreground",
              badgeColor: "text-blue-600",
            },
            {
              icon: Heart,
              title: "Social Emotional Learning",
              desc: "Eksplorasi minat bakat melalui layanan individu maupun klasikal, melatih anak mengenali dan mengelola emosi diri serta orang lain.",
              badge: "Mental Health Awareness",
              iconHoverBg: "group-hover:bg-destructive group-hover:text-destructive-foreground",
              badgeColor: "text-destructive",
            },
            {
              icon: Leaf,
              title: "Sekolah Adiwiyata",
              desc: "Berstatus Adiwiyata Tingkat Kabupaten — membangun kesadaran lingkungan melalui kurikulum dan aksi nyata.",
              badge: "Adiwiyata Kabupaten",
              iconHoverBg: "group-hover:bg-primary group-hover:text-primary-foreground",
              badgeColor: "text-primary",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              className="p-10 rounded-5xl bg-background border border-border shadow-sm hover:-translate-y-1 hover:scale-[1.02] transition-all group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <div className={`w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center mb-8 border border-border ${item.iconHoverBg} transition-all`}>
                <item.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black mb-4 tracking-tight text-foreground">{item.title}</h3>
              <p className="text-muted-foreground mb-8 leading-relaxed font-medium">{item.desc}</p>
              <div className={`pt-6 border-t border-border flex items-center gap-2 ${item.badgeColor} font-black text-xs uppercase tracking-widest`}>
                <CheckCircle2 className="w-4 h-4" /> {item.badge}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. ACTIVITY SHOWCASE */}
      <section className="py-32 bg-sci-slate-dark text-primary-foreground overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl lg:text-5xl font-black mb-6 tracking-tight">Aktivitas Santri MTs</h2>
              <p className="text-primary-foreground/70 text-lg font-medium leading-relaxed">Membangun kenangan masa remaja dalam ekosistem yang suportif.</p>
            </div>
            <button className="px-8 py-4 bg-primary-foreground/10 hover:bg-primary-foreground/20 border border-primary-foreground/20 rounded-2xl font-bold flex items-center gap-2 transition-all">
              Galeri Kegiatan <TrendingUp className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-auto md:h-[600px]">
            <motion.div
              className="md:col-span-2 md:row-span-2 rounded-5xl relative overflow-hidden group hover:-translate-y-1 hover:scale-[1.01] transition-all border border-primary-foreground/10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <img src={mtsLeadership} alt="Leadership Camp santri MTs" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-10 left-10">
                <h4 className="text-2xl font-black mb-2 text-white">Leadership Camp</h4>
                <p className="text-white/80 text-sm font-bold uppercase tracking-widest">Melatih Kemandirian</p>
              </div>
            </motion.div>
            <motion.div
              className="rounded-5xl relative overflow-hidden group hover:-translate-y-1 hover:scale-[1.01] transition-all border border-primary-foreground/10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <img src={mtsCalligraphy} alt="Kegiatan kaligrafi santri MTs" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <Palette className="mb-2 text-white w-7 h-7" />
                <h4 className="font-black text-white text-lg">Art & Calligraphy</h4>
              </div>
            </motion.div>
            <motion.div
              className="rounded-5xl relative overflow-hidden group hover:-translate-y-1 hover:scale-[1.01] transition-all border border-primary-foreground/10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <img src={mtsScienceProject} alt="Kegiatan sains santri MTs" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <Trophy className="mb-2 text-white w-7 h-7" />
                <h4 className="font-black text-white text-lg">Science Project</h4>
              </div>
            </motion.div>
            <motion.div
              className="md:col-span-2 rounded-5xl relative overflow-hidden group hover:-translate-y-1 hover:scale-[1.01] transition-all border border-primary-foreground/10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <img src={mtsSunnahSports} alt="Kegiatan memanah santri MTs" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-8 right-8 text-right">
                <h4 className="text-2xl font-black text-white">Sunnah Sports</h4>
                <p className="text-white/80 font-bold uppercase text-xs tracking-widest">Memanah & Berkuda</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4.5 FASILITAS PENDUKUNG & SKEMA */}
      <section className="py-24 bg-secondary border-y border-border">
        <div className="container mx-auto px-6 space-y-20">
          <div>
            <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
              <h2 className="text-3xl lg:text-4xl font-black text-foreground tracking-tight">Fasilitas Pendukung MTs</h2>
              <p className="text-base text-muted-foreground font-medium">Ruang belajar dan pengembangan diri yang lengkap untuk santri usia remaja.</p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: BookOpen, label: "Perpustakaan & Ruang Tahfidz" },
                { icon: Wrench, label: "Lab STEAM & TIK" },
                { icon: Leaf, label: "Taman Adiwiyata" },
                { icon: Trophy, label: "Lapangan Olahraga" },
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

          <div>
            <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
              <h2 className="text-3xl lg:text-4xl font-black text-foreground tracking-tight">Pilihan Skema: Full Day vs Boarding</h2>
              <p className="text-base text-muted-foreground font-medium">Dua jalur dengan kurikulum akademik yang sama, berbeda pada intensitas pembinaan asrama.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <div className="p-8 bg-background rounded-[2rem] border border-border space-y-4">
                <span className="inline-block px-4 py-1.5 bg-secondary text-muted-foreground border border-border rounded-full text-[10px] font-black uppercase tracking-widest">Full Day</span>
                <h3 className="text-2xl font-black text-foreground">Pulang Setiap Hari</h3>
                <p className="text-muted-foreground font-medium text-sm leading-relaxed">07.00 – 15.30 di sekolah dengan pembiasaan shalat, tahfidz harian, dan kegiatan akademik penuh. Sore hingga malam bersama keluarga di rumah.</p>
                <ul className="space-y-2 text-sm text-foreground/80 font-medium">
                  <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" /> Target tahfidz 3 juz dalam 3 tahun</li>
                  <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" /> Cocok untuk keluarga di Bandung & sekitarnya</li>
                </ul>
              </div>
              <div className="p-8 bg-primary text-primary-foreground rounded-[2rem] space-y-4 shadow-xl">
                <span className="inline-block px-4 py-1.5 bg-accent text-accent-foreground rounded-full text-[10px] font-black uppercase tracking-widest">Boarding</span>
                <h3 className="text-2xl font-black">Mondok di Asrama</h3>
                <p className="text-primary-foreground/80 font-medium text-sm leading-relaxed">Pembinaan karakter 24/7 dengan musyrif/musyrifah, qiyamul lail, dan halaqah tahfidz intensif. Kunjungan orang tua terjadwal.</p>
                <ul className="space-y-2 text-sm font-medium">
                  <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" /> Target tahfidz minimal 5 juz dalam 3 tahun</li>
                  <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" /> Lingkungan terjaga dari distraksi gawai</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SCARCITY */}
      <section className="py-24 bg-destructive/10 text-center">
        <div className="container mx-auto px-6 max-w-4xl space-y-10">
          <h2 className="text-3xl lg:text-5xl font-black text-foreground tracking-tight leading-tight">Pastikan Tempat untuk Putra-Putri Anda</h2>
          <div className="inline-flex flex-col items-center w-full max-w-md mx-auto">
            <div className="text-4xl font-black text-destructive mb-4">Sisa Kuota: 8 Santri</div>
            <div className="w-full h-4 bg-border rounded-full overflow-hidden shadow-inner">
              <motion.div
                className="h-full bg-destructive rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: "60%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </div>
            <p className="mt-6 text-xs font-black text-muted-foreground uppercase tracking-widest italic">Seleksi Gelombang II Segera Ditutup</p>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIAL & E-BOOK */}
      <section className="py-16 md:py-24 lg:py-32 container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {/* Testimonial Slider */}
          <motion.div
            className="space-y-8 md:space-y-10 flex flex-col justify-center"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="space-y-3 md:space-y-4">
              <h2 className="text-3xl md:text-4xl font-black text-foreground tracking-tight">Kisah Keluarga MTs</h2>
              <p className="text-muted-foreground font-medium">Apa kata mereka yang telah membuktikan transformasi di MTs SCI.</p>
            </div>

            <div className="relative overflow-hidden">
              <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                {testimonials.map((t, i) => (
                  <div key={i} className="w-full flex-shrink-0">
                    <div className={`p-6 sm:p-8 md:p-10 ${t.bg} rounded-3xl md:rounded-5xl border-2 ${t.border} flex flex-col h-full`}>
                      <Quote className={`${t.color} mb-6 md:mb-8 w-10 h-10 md:w-12 md:h-12 opacity-20`} />
                      <p className="text-foreground/80 mb-8 md:mb-10 font-medium italic text-lg md:text-xl leading-relaxed flex-grow">"{t.quote}"</p>
                      <div className="pt-6 md:pt-8 border-t border-border flex items-center gap-4 md:gap-5">
                        <img src={t.image} alt={t.name} className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl flex-shrink-0 object-cover shadow-sm" />
                        <div>
                          <h5 className="font-black text-foreground text-base md:text-lg">{t.name}</h5>
                          <p className={`${t.color} text-[10px] md:text-xs font-bold uppercase tracking-widest`}>{t.role}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3 md:gap-4 mt-6 md:mt-8">
                <button onClick={prevSlide} aria-label="Sebelumnya" className="p-3 md:p-4 bg-secondary rounded-xl md:rounded-2xl hover:bg-primary hover:text-primary-foreground transition-all text-muted-foreground">
                  <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
                </button>
                <div className="flex gap-2">
                  {testimonials.map((_, i) => (
                    <div key={i} className={`h-2 rounded-full transition-all ${i === currentSlide ? "w-8 bg-primary" : "w-2 bg-border"}`} />
                  ))}
                </div>
                <button onClick={nextSlide} aria-label="Berikutnya" className="p-3 md:p-4 bg-secondary rounded-xl md:rounded-2xl hover:bg-primary hover:text-primary-foreground transition-all text-muted-foreground">
                  <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* E-Book Lead Magnet */}
          <motion.div
            className="bg-blue-900 rounded-3xl md:rounded-[3rem] lg:rounded-[4rem] p-6 sm:p-8 md:p-10 lg:p-14 text-primary-foreground relative overflow-hidden shadow-2xl flex flex-col justify-center border border-blue-800"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-700 rounded-full blur-[120px] opacity-40" />
            <div className="relative z-10 space-y-6 md:space-y-8">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-accent rounded-2xl md:rounded-[2rem] flex items-center justify-center text-accent-foreground shadow-xl">
                <Download className="w-8 h-8 md:w-10 md:h-10" />
              </div>
              <div className="space-y-3 md:space-y-4">
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-tight text-balance">E-Book Parenting Remaja Muslim</h3>
                <p className="text-blue-100 text-base md:text-lg font-medium leading-relaxed opacity-90">Kiat mendampingi anak melewati masa aqil baligh dengan pendekatan Qurani.</p>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-blue-200">Nomor WhatsApp Aktif</label>
                  <input type="text" placeholder="Contoh: 0812..." className="w-full px-5 md:px-8 py-4 md:py-5 rounded-xl md:rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-blue-200/70 font-bold outline-none focus:bg-white/20 transition-all" />
                </div>
                <button className="w-full py-5 md:py-6 bg-accent text-accent-foreground font-black rounded-xl md:rounded-2xl hover:bg-accent/90 transition-all shadow-xl uppercase tracking-widest text-xs md:text-sm">Dapatkan Akses Gratis Sekarang</button>
              </div>
              <p className="text-xs text-blue-200/70 font-bold tracking-wide italic">*Tautan unduh akan dikirim langsung ke WhatsApp Anda.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="py-24 container mx-auto px-6">
        <div className="bg-primary rounded-[4rem] p-10 lg:p-20 text-primary-foreground relative overflow-hidden shadow-2xl">
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="lg:w-3/5 space-y-6">
              <div className="inline-block px-6 py-2 bg-accent text-accent-foreground rounded-full text-xs font-black uppercase tracking-widest shadow-lg">Pendaftaran MTs TA 2026/2027</div>
              <h2 className="text-4xl lg:text-6xl font-black tracking-tight leading-tight text-balance">Siapkan Mental Tangguh Sedini Mungkin</h2>
              <p className="text-xl text-primary-foreground/80 font-medium max-w-2xl leading-relaxed text-balance">Bergabunglah dengan ekosistem pendidikan yang peduli pada pertumbuhan karakter anak Anda.</p>
            </div>
            <div className="lg:w-2/5 flex flex-col gap-4 w-full">
              <button className="w-full px-12 py-6 bg-background text-primary font-black rounded-[2rem] hover:-translate-y-1 transition-all shadow-xl uppercase tracking-widest text-sm flex items-center justify-center gap-2">
                <MessageCircle className="w-5 h-5" /> Konsultasi PPDB MTs
              </button>
              <button className="w-full px-12 py-6 bg-primary/80 border-2 border-primary-foreground/20 text-primary-foreground font-black rounded-[2rem] hover:bg-primary/60 transition-all uppercase tracking-widest text-sm">
                Download Brosur MTs
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MadrasahTsanawiyah;
