import { ArrowRight, ShieldCheck, Cpu, Code, GraduationCap, BookOpen, CheckCircle2, ExternalLink, MessageCircle, Gift, Download, BrainCircuit, Cloud, Code2, Database, Quote } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import maHero from "@/assets/banner_ma.webp";
import projectAntrian from "@/assets/project-antrian.jpg";
import projectHafalan from "@/assets/project-hafalan.jpg";
import projectDashboard from "@/assets/project-dashboard.jpg";
import testimoniSarah from "@/assets/testimoni-sarah.jpg";
import testimoniRidwan from "@/assets/testimoni-ridwan.jpg";

const MadrasahAliyah = () => {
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
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent/20 border border-accent/30 rounded-full text-accent text-sm font-bold animate-pulse">
                <ShieldCheck className="w-4 h-4" /> Kuota Terbatas: Sisa 5 Kursi Lagi
              </div>
              <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight text-primary-foreground">
                Membangun Generasi <span className="text-accent">Qur'ani & Ahli Teknologi</span>
              </h1>
              <p className="text-xl text-primary-foreground/80 max-w-2xl leading-relaxed font-medium">
                Persiapan Karir Digital di Madrasah Aliyah. Santri kami membangun solusi nyata dengan AI, Cloud, dan Adab Islami sebagai fondasi utama.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <button className="px-10 py-5 bg-accent hover:bg-accent/90 text-accent-foreground font-black rounded-2xl transition-all shadow-xl flex items-center gap-2">
                  Daftar Sekarang <ArrowRight className="w-5 h-5" />
                </button>
                <button className="px-10 py-5 bg-primary-foreground/10 hover:bg-primary-foreground/20 backdrop-blur-md border border-primary-foreground/20 font-bold rounded-2xl transition-all text-primary-foreground flex items-center gap-2">
                  <Download className="w-5 h-5" /> Unduh Silabus IT & AI
                </button>
              </div>
            </motion.div>

            <motion.div
              className="lg:w-2/5 relative w-full h-[500px] lg:h-[600px]"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className="relative w-full h-full rounded-[4rem] overflow-hidden shadow-2xl border-2 border-primary-foreground/5 rotate-2 hover:rotate-0 transition-transform duration-700">
                <img src={maHero} alt="Santri MA SCI presentasi proyek digital" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                <div className="absolute top-10 right-10 bg-background px-6 py-4 rounded-full shadow-xl flex items-center gap-3 animate-elegant-float z-20">
                  <div className="w-10 h-10 bg-sci-emerald-light rounded-xl flex items-center justify-center text-primary shadow-sm">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <span className="text-foreground font-black text-lg tracking-tight">#FutureReady</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. TRUST BAR */}
      <section className="py-12 bg-secondary border-b border-border">
        <div className="container mx-auto px-6">
          <p className="text-center text-sm font-black text-muted-foreground uppercase tracking-[0.3em] mb-8">Mempelajari Teknologi Masa Depan</p>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {[
              { icon: BrainCircuit, label: "Google AI" },
              { icon: Cloud, label: "Supabase" },
              { icon: Code2, label: "React JS" },
              { icon: Database, label: "PostgreSQL" },
            ].map((tech) => (
              <div key={tech.label} className="flex items-center gap-2 font-black text-2xl tracking-tighter text-foreground">
                <tech.icon className="w-8 h-8" /> {tech.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CURRICULUM HIGHLIGHTS */}
      <section className="py-32 container mx-auto px-6">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-20 space-y-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-6xl font-black text-foreground tracking-tight">Mengapa Memilih MA SCI?</h2>
          <p className="text-lg text-muted-foreground font-medium">Kurikulum yang dirancang untuk menghasilkan lulusan yang kompetitif tanpa kehilangan identitas Islami.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Code,
              title: "IT & AI Integrasi",
              desc: "Santri belajar membangun aplikasi nyata menggunakan AI untuk efisiensi kerja dan dakwah digital.",
              badge: "Portofolio Aplikasi Nyata",
              iconHoverBg: "group-hover:bg-primary group-hover:text-primary-foreground",
              badgeColor: "text-primary",
            },
            {
              icon: GraduationCap,
              title: "Persiapan PTN",
              desc: "Bimbingan intensif masuk PTN Favorit dan persiapan ijazah digital untuk melamar beasiswa global.",
              badge: "86% Alumni Masuk PTN",
              iconHoverBg: "group-hover:bg-blue-600 group-hover:text-primary-foreground",
              badgeColor: "text-blue-600",
            },
            {
              icon: BookOpen,
              title: "Tahfidz Mutqin",
              desc: "Target minimal 5 juz selama 3 tahun dengan metode setoran harian dan murojaah terukur untuk hafalan yang kuat.",
              badge: "Minimal 5 Juz / 3 Tahun",
              iconHoverBg: "group-hover:bg-orange-600 group-hover:text-primary-foreground",
              badgeColor: "text-orange-600",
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

      {/* 4. STUDENT PORTFOLIO */}
      <section className="py-32 bg-sci-slate-dark text-primary-foreground overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl lg:text-5xl font-black mb-6 tracking-tight">Showcase Karya Santri</h2>
              <p className="text-primary-foreground/50 text-lg font-medium leading-relaxed">Bukti nyata hasil pembelajaran. Lulusan MA SCI dibekali dengan portofolio proyek digital yang siap pakai di industri.</p>
            </div>
            <button className="px-8 py-4 bg-primary-foreground/10 hover:bg-primary-foreground/20 border border-primary-foreground/20 rounded-2xl font-bold flex items-center gap-2 transition-all">
              Lihat Semua Proyek <ExternalLink className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { image: projectAntrian, tech: "React & Supabase", techColor: "text-sci-emerald-light", title: "Sistem Manajemen Antrian", student: "Zaid - Kelas XII" },
              { image: projectHafalan, tech: "Flutter & AI", techColor: "text-blue-400", title: "Aplikasi Hafalan Mandiri", student: "Akhmad - Kelas XI" },
              { image: projectDashboard, tech: "Next.js & Tailwind", techColor: "text-orange-400", title: "Dashboard Monitoring Santri", student: "Fulan - Kelas XII" },
            ].map((project, i) => (
              <motion.div
                key={project.title}
                className="bg-foreground/10 border border-foreground/20 rounded-5xl overflow-hidden group hover:-translate-y-1 hover:scale-[1.02] transition-all"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <div className="aspect-video overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-8">
                  <div className={`text-[10px] font-black ${project.techColor} uppercase tracking-[0.2em] mb-3`}>{project.tech}</div>
                  <h4 className="text-2xl font-black mb-4">{project.title}</h4>
                  <div className="flex items-center justify-between pt-6 border-t border-primary-foreground/20">
                    <span className="text-sm text-primary-foreground/50 font-bold">{project.student}</span>
                    <ArrowRight className="w-5 h-5 text-primary-foreground/30 group-hover:text-primary-foreground group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SCARCITY */}
      <section className="py-24 bg-sci-orange text-center">
        <div className="container mx-auto px-6 max-w-4xl space-y-10">
          <h2 className="text-3xl lg:text-5xl font-black text-foreground tracking-tight leading-tight">Hanya Menerima 20 Santri Pilihan Per Tahun</h2>
          <p className="text-lg text-foreground/80 font-medium leading-relaxed">
            Kami membatasi kuota pendaftaran demi memastikan setiap santri mendapatkan bimbingan intensif dalam proyek IT, AI, serta pendampingan hafalan Al-Qur'an secara personal.
          </p>
          <div className="inline-flex flex-col items-center w-full max-w-md mx-auto">
            <div className="text-4xl font-black text-primary mb-4">Sisa Slot: 5 Kursi</div>
            <div className="w-full h-4 bg-border rounded-full overflow-hidden shadow-inner">
              <motion.div
                className="h-full bg-primary rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: "75%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </div>
            <p className="mt-6 text-xs font-black text-muted-foreground uppercase tracking-widest italic">Update Terakhir: Hari Ini</p>
          </div>
        </div>
      </section>

      {/* 5.5 FASILITAS PENDUKUNG & SKEMA */}
      <section className="py-24 bg-secondary border-y border-border">
        <div className="container mx-auto px-6 space-y-20">
          <div>
            <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
              <h2 className="text-3xl lg:text-4xl font-black text-foreground tracking-tight">Fasilitas Pendukung MA</h2>
              <p className="text-base text-muted-foreground font-medium">Ekosistem digital dan ruang ibadah untuk mempersiapkan santri menuju karier dan PTN.</p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: Cpu, label: "Innovation & AI Lab" },
                { icon: Code, label: "Coding Studio" },
                { icon: BookOpen, label: "Ruang Tahfidz" },
                { icon: GraduationCap, label: "Bimbingan PTN" },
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
              <p className="text-base text-muted-foreground font-medium">Kurikulum IT & tahfidz yang sama, berbeda pada intensitas pembinaan asrama.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <div className="p-8 bg-background rounded-[2rem] border border-border space-y-4">
                <span className="inline-block px-4 py-1.5 bg-secondary text-muted-foreground border border-border rounded-full text-[10px] font-black uppercase tracking-widest">Full Day</span>
                <h3 className="text-2xl font-black text-foreground">Pulang Setiap Hari</h3>
                <p className="text-muted-foreground font-medium text-sm leading-relaxed">Pembelajaran akademik & coding penuh di siang hari, dilanjutkan murojaah dan kegiatan keluarga di rumah pada sore hingga malam.</p>
                <ul className="space-y-2 text-sm text-foreground/80 font-medium">
                  <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" /> Target tahfidz 3 juz dalam 3 tahun</li>
                  <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" /> Bimbingan portofolio IT setelah jam sekolah</li>
                </ul>
              </div>
              <div className="p-8 bg-primary text-primary-foreground rounded-[2rem] space-y-4 shadow-xl">
                <span className="inline-block px-4 py-1.5 bg-accent text-accent-foreground rounded-full text-[10px] font-black uppercase tracking-widest">Boarding</span>
                <h3 className="text-2xl font-black">Mondok di Asrama</h3>
                <p className="text-primary-foreground/80 font-medium text-sm leading-relaxed">Pembinaan 24/7 dengan qiyamul lail, halaqah tahfidz, dan sesi coding malam. Akses langsung ke Innovation Hub setelah maghrib.</p>
                <ul className="space-y-2 text-sm font-medium">
                  <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" /> Target tahfidz minimal 5 juz dalam 3 tahun</li>
                  <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" /> Mentoring proyek IT lebih intensif</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONI MA */}
      <section className="py-32 container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-12">
            <div className="space-y-6 text-left">
              <h2 className="text-4xl lg:text-5xl font-black text-foreground tracking-tight leading-tight">Apa Kata Orang Tua Santri MA?</h2>
              <p className="text-lg text-muted-foreground font-medium">Kepercayaan keluarga adalah dorongan bagi kami untuk terus berinovasi.</p>
            </div>
            <div className="space-y-6">
              {[
                { image: testimoniSarah, quote: "Kurikulum IT di MA SCI sangat aplikatif. Anak saya sekarang sudah bisa membuat landing page sendiri sambil tetap menjaga hafalan 10 juz-nya.", name: "Hj. Sarah Syarif", role: "Pengusaha" },
                { image: testimoniRidwan, quote: "Sebagai praktisi IT, saya kagum dengan stack teknologi yang diajarkan. Sangat relevan dengan kebutuhan industri saat ini.", name: "Bpk. Ridwan", role: "IT Expert" },
              ].map((t, i) => (
                <motion.div
                  key={t.name}
                  className="p-8 bg-background rounded-5xl border border-border shadow-sm flex gap-6 hover:-translate-y-1 transition-all"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                >
                  <div className="w-16 h-16 rounded-2xl flex-shrink-0 overflow-hidden border-2 border-border">
                    <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="text-left">
                    <Quote className="text-sci-emerald-light mb-2 w-6 h-6" />
                    <p className="text-foreground/80 mb-4 font-medium italic">"{t.quote}"</p>
                    <h5 className="font-black text-foreground">{t.name} - <span className="text-sm font-bold text-primary uppercase tracking-widest">{t.role}</span></h5>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* E-Book Lead Magnet */}
          <motion.div
            className="bg-primary rounded-[4rem] p-12 lg:p-16 text-primary-foreground relative overflow-hidden shadow-2xl"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative z-10 space-y-8">
              <div className="w-20 h-20 bg-accent rounded-[2rem] flex items-center justify-center text-accent-foreground shadow-xl">
                <Gift className="w-10 h-10" />
              </div>
              <h3 className="text-3xl lg:text-4xl font-black tracking-tight leading-tight">Gratis: Panduan Top Secret Canva untuk Santri</h3>
              <p className="text-primary-foreground/80 text-lg font-medium leading-relaxed">Dapatkan e-book eksklusif strategi desain digital untuk santri abad 21. Masukkan WhatsApp Anda untuk mendapatkan akses instan.</p>
              <div className="flex flex-col gap-4">
                <input type="text" placeholder="Nomor WhatsApp (Contoh: 0812...)" className="w-full px-8 py-5 rounded-2xl bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 font-bold outline-none focus:bg-primary-foreground/20 transition-all" />
                <button className="w-full py-5 bg-accent text-accent-foreground font-black rounded-2xl hover:bg-accent/90 transition-all shadow-xl uppercase tracking-widest text-sm">Unduh Sekarang</button>
              </div>
            </div>
            <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-primary/80 rounded-full blur-[100px]" />
          </motion.div>
        </div>
      </section>

      {/* AYAT AL-QUR'AN */}
      <section className="py-24 bg-secondary border-y border-border">
        <div className="container mx-auto px-6 max-w-4xl text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <BookOpen className="w-10 h-10 mx-auto text-primary opacity-40" />
            <blockquote className="text-2xl lg:text-3xl font-black text-foreground leading-relaxed tracking-tight" dir="rtl" lang="ar">
              يَرْفَعِ ٱللَّهُ ٱلَّذِينَ ءَامَنُوا۟ مِنكُمْ وَٱلَّذِينَ أُوتُوا۟ ٱلْعِلْمَ دَرَجَـٰتٍ
            </blockquote>
            <p className="text-lg lg:text-xl text-muted-foreground font-medium leading-relaxed italic max-w-2xl mx-auto">
              "Allah akan meninggikan orang-orang yang beriman di antaramu dan orang-orang yang diberi ilmu pengetahuan beberapa derajat."
            </p>
            <p className="text-sm font-black text-primary uppercase tracking-widest">
              QS. Al-Mujadalah: 11
            </p>
          </motion.div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="py-24 container mx-auto px-6 text-center">
        <div className="bg-primary rounded-[4rem] p-10 lg:p-24 text-primary-foreground space-y-12 relative overflow-hidden shadow-2xl">
          <div className="relative z-10 space-y-6">
            <div className="inline-block px-6 py-2 bg-accent text-accent-foreground rounded-full text-xs font-black uppercase tracking-widest shadow-lg">
              Pendaftaran Madrasah Aliyah TA 2026/2027
            </div>
            <h2 className="text-4xl lg:text-7xl font-black tracking-tight leading-tight text-balance">Wujudkan Karir Digital & Keberkahan Quran</h2>
            <p className="text-xl text-primary-foreground/80 font-medium max-w-3xl mx-auto leading-relaxed text-balance">
              Jadilah bagian dari generasi pemimpin masa depan yang menguasai teknologi tanpa melupakan identitas sebagai hamba Allah.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 pt-8">
              <button className="w-full md:w-auto px-12 py-6 bg-background text-primary font-black rounded-[2rem] hover:-translate-y-1 transition-all shadow-xl uppercase tracking-widest text-sm flex items-center justify-center gap-2">
                <MessageCircle className="w-5 h-5" /> Konsultasi via WhatsApp
              </button>
              <button className="w-full md:w-auto px-12 py-6 bg-primary/80 border-2 border-sci-emerald text-primary-foreground font-black rounded-[2rem] hover:bg-primary/60 transition-all uppercase tracking-widest text-sm">
                Lihat Kurikulum Detail
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MadrasahAliyah;
