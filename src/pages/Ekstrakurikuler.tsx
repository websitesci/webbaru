import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Target, Code, Mic, Wind, Cpu, Palette, Calendar, ChevronRight, Sparkles, Trophy, Award, X, SearchX, Users, BookOpen, Calculator, Languages, Play, Loader2, Flag, Goal, Swords, FlaskConical, Shield, Gamepad2 } from "lucide-react";

import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import ekskulArchery from "@/assets/archery-sci.webp";
import ekskulCoding from "@/assets/IT.webp";
import ekskulSpeaking from "@/assets/public-speaking.webp";
import ekskulFutsal from "@/assets/Futsal.webp";
import ekskulEsport from "@/assets/Esport.webp";
import ekskulBadminton from "@/assets/Badminton.webp";
import ekskulSains from "@/assets/Sainsclub.webp";
import ekskulPramuka from "@/assets/Pramuka.webp";
import ekskulOsis from "@/assets/ekskul-osis.jpg";
import ekskulEnglish from "@/assets/english-club-sci.webp";
import ekskulMath from "@/assets/Mathclub.webp";
import ekskulArabic from "@/assets/Arabicclub.webp";
import ekskulPaskibra from "@/assets/paskibra-sci.webp";


type Category = "all" | "olahraga" | "stem" | "seni" | "leadership" | "akademik";

interface ExtraItem {
  id: number;
  title: string;
  category: Category[];
  categoryLabel: string;
  description: string;
  detailDesc: string;
  schedule: string;
  image: string;
  icon: React.ReactNode;
  colorClass: string;
  bgClass: string;
}

const extraItems: ExtraItem[] = [
  {
    id: 1,
    title: "Archery Club (Memanah)",
    category: ["olahraga"],
    categoryLabel: "Olahraga",
    description: "Melatih konsentrasi tinggi, ketenangan mental, dan koordinasi fisik sesuai sunnah Rasulullah SAW.",
    detailDesc: "Klub panahan SCI merupakan salah satu favorit santri. Di sini, santri dibimbing oleh pelatih profesional untuk menguasai teknik dasar hingga lanjutan. Tidak hanya fisik, memanah melatih santri untuk sabar dan fokus pada satu tujuan (Hadaf).\n\nKegiatan rutin meliputi latihan akurasi jarak, turnamen internal berkala, dan persiapan menuju kejuaraan antar sekolah di tingkat daerah maupun nasional.",
    schedule: "Selasa Sore",
    image: ekskulArchery,
    icon: <Target className="w-6 h-6" />,
    colorClass: "text-emerald-600",
    bgClass: "bg-emerald-50",
  },
  {
    id: 2,
    title: "Web & App Development",
    category: ["stem"],
    categoryLabel: "STEM",
    description: "Membekali santri dengan kemampuan coding (React, JavaScript) untuk membangun solusi digital masa depan.",
    detailDesc: "Program Coding di SCI didesain untuk mengenalkan dunia teknologi sejak dini. Santri belajar logika pemrograman, desain UI/UX, hingga membangun landing page dan aplikasi sederhana yang bermanfaat.\n\nKami menggunakan kurikulum berbasis proyek (Project Based Learning) sehingga setiap akhir semester santri memiliki portofolio karya digital yang bisa dipamerkan secara online.",
    schedule: "Selasa Sore",
    image: ekskulCoding,
    icon: <Code className="w-6 h-6" />,
    colorClass: "text-blue-600",
    bgClass: "bg-blue-50",
  },
  {
    id: 3,
    title: "Public Speaking & Debat",
    category: ["leadership", "seni"],
    categoryLabel: "Soft Skill",
    description: "Pelatihan retorika bilingual (Arab & Inggris) untuk melahirkan orator dan pendakwah masa depan.",
    detailDesc: "Kemampuan komunikasi adalah kunci kepemimpinan. Di klub ini, santri diajarkan cara menyusun materi pidato yang persuasif, mengelola nervousness, hingga teknik vokal dan bahasa tubuh di depan umum.\n\nLatihan rutin dilakukan menggunakan tiga bahasa (Indonesia, Arab, Inggris) untuk mempersiapkan santri menjadi pendakwah global yang siap berkontribusi di kancah internasional.",
    schedule: "Kamis Sore",
    image: ekskulSpeaking,
    icon: <Mic className="w-6 h-6" />,
    colorClass: "text-purple-600",
    bgClass: "bg-purple-50",
  },
  {
    id: 4,
    title: "Futsal",
    category: ["olahraga"],
    categoryLabel: "Olahraga",
    description: "Mengembangkan bakat olahraga, kerja sama tim, dan kebugaran fisik melalui teknik sepak bola dalam ruangan.",
    detailDesc: "Futsal Club SCI fokus pada penguatan teknik dasar permainan (passing, dribbling, shooting, control) serta pemahaman taktik dan strategi bertanding. Santri dilatih untuk meningkatkan ketahanan fisik, kelincahan, dan sportivitas tinggi dalam atmosfer latihan yang suportif.\n\nProgram unggulan meliputi liga internal sekolah, latih tanding (sparing) rutin dengan sekolah lain, serta persiapan intensif mengikuti turnamen futsal antar-pelajar di tingkat daerah maupun nasional.",
    schedule: "Selasa Sore, Sabtu Pagi",
    image: ekskulFutsal,
    icon: <Goal className="w-6 h-6" />,
    colorClass: "text-LimeGreen-600",
    bgClass: "bg-LimeGreen-50",
  },
  {
    id: 5,
    title: "Badminton",
    category: ["olahraga"],
    categoryLabel: "Olahraga",
    description: "Melatih ketangkasan, refleks, dan stamina melalui penguasaan teknik dasar bulu tangkis secara intensif.",
    detailDesc: "Badminton Club SCI berfokus pada pengembangan keterampilan teknik (service, smash, dropshot, netting) serta penempatan posisi kaki (footwork) yang benar. Santri diarahkan untuk mengasah fokus mental, kecepatan mengambil keputusan, dan akurasi pukulan di lapangan.\n\nProgram unggulan meliputi turnamen internal nomor tunggal dan ganda, pembinaan atlet berbakat untuk ajang O2SN (Olimpiade Olahraga Siswa Nasional), serta uji tanding berkala dengan klub luar.",
    schedule: "Selasa Sore",
    image: ekskulBadminton,
    icon: <Swords className="w-6 h-6" />,
    colorClass: "text-MediumSpringGreen-600",
    bgClass: "bg-MediumSpringGreen-50",
  },
  {
    id: 6,
    title: "E-Sport",
    category: ["olahraga"],
    categoryLabel: "Olahraga",
    description: "Mengasah kemampuan strategi, kerja sama tim, dan sportivitas melalui ekosistem kompetisi game elektronik yang sehat.",
    detailDesc: "Esport Club SCI fokus pada pengembangan komunikasi taktis, refleks, analisis strategi permainan (VOD review), serta mentalitas kompetitif yang positif. Santri diarahkan untuk tidak sekadar bermain game, melainkan memahami manajemen waktu, menjaga kesehatan fisik, dan menerapkan disiplin digital.\n\nProgram unggulan meliputi turnamen internal sekolah, pelatihan peran (role) spesifik dalam tim, serta persiapan intensif menuju turnamen esport antar-pelajar resmi di tingkat regional maupun nasional.",
    schedule: "Selasa Sore, Sabtu Pagi",
    image: ekskulEsport,
    icon: <Gamepad2 className="w-6 h-6" />,
    colorClass: "text-LimeGreen-600",
    bgClass: "bg-LimeGreen-50",
  },
  {
    id: 7,
    title: "OSIS (Organisasi Siswa)",
    category: ["leadership"],
    categoryLabel: "Leadership",
    description: "Wadah kepemimpinan santri untuk mengasah kemampuan manajerial, organisasi, dan pengambilan keputusan.",
    detailDesc: "OSIS SCI merupakan organisasi resmi yang menjadi laboratorium kepemimpinan bagi santri terpilih. Di sini mereka belajar menyusun program kerja, mengelola anggaran, hingga mengkoordinasikan acara berskala besar.\n\nMelalui OSIS, santri dilatih untuk menjadi pemimpin yang amanah, visioner, dan mampu bekerja sama dalam tim demi kemajuan lingkungan pesantren.",
    schedule: "Setiap Hari (After School)",
    image: ekskulOsis,
    icon: <Users className="w-6 h-6" />,
    colorClass: "text-rose-600",
    bgClass: "bg-rose-50",
  },
  {
    id: 8,
    title: "Sains Club",
    category: ["akademik", "stem"],
    categoryLabel: "Akademik & Bahasa",
    description: "Mengasah daya kritis, logika, dan kreativitas melalui eksplorasi dan eksperimen sains yang menyenangkan.",
    detailDesc: "Sains Club SCI fokus pada pendalaman ilmu pengetahuan alam (Fisika, Kimia, Biologi) melalui pendekatan praktikum langsung. Santri diajak memecahkan masalah ilmiah dan memahami fenomena alam sekitar dengan metode berpikir kritis (critical thinking) dan pemecahan masalah.\n\nProgram unggulan meliputi pameran proyek sains (Science Fair), penelitian lingkungan mandiri, serta bimbingan intensif untuk persiapan Olimpiade Sains Nasional (OSN).",
    schedule: "Senin Sore",
    image: ekskulSains,
    icon: <FlaskConical className="w-6 h-6" />,
    colorClass: "text-Fuchsia-600",
    bgClass: "bg-Fuchsia-50",
  },
  {
    id: 9,
    title: "English Club",
    category: ["akademik", "seni"],
    categoryLabel: "Akademik & Bahasa",
    description: "Meningkatkan kemampuan bahasa Inggris melalui diskusi, debat, storytelling, dan English Day.",
    detailDesc: "English Club SCI dirancang untuk menciptakan lingkungan berbahasa Inggris yang aktif dan menyenangkan. Santri berlatih conversation, writing, hingga public speaking dalam bahasa Inggris.\n\nProgram unggulan meliputi English Day setiap minggu, spelling bee competition, dan persiapan sertifikasi TOEFL Junior untuk santri berprestasi.",
    schedule: "Kamis Sore",
    image: ekskulEnglish,
    icon: <BookOpen className="w-6 h-6" />,
    colorClass: "text-teal-600",
    bgClass: "bg-teal-50",
  },
  {
    id: 10,
    title: "Math Club",
    category: ["akademik", "stem"],
    categoryLabel: "Akademik & STEM",
    description: "Mengembangkan logika berpikir dan kemampuan problem solving melalui kompetisi matematika.",
    detailDesc: "Math Club SCI adalah wadah bagi santri yang memiliki minat tinggi di bidang matematika. Mereka dilatih untuk menyelesaikan soal-soal olimpiade dan mengembangkan pola pikir analitis.\n\nKlub ini rutin mengikuti Kompetisi Sains Nasional (KSN), Olimpiade Matematika, serta mengadakan math day internal yang menantang dan seru.",
    schedule: "Selasa & Jumat Sore",
    image: ekskulMath,
    icon: <Calculator className="w-6 h-6" />,
    colorClass: "text-cyan-600",
    bgClass: "bg-cyan-50",
  },
  {
    id: 11,
    title: "Arabic Club",
    category: ["akademik", "seni"],
    categoryLabel: "Akademik & Bahasa",
    description: "Memperdalam kemahiran bahasa Arab melalui muhadatsah, muhadoroh, dan Arabic Day.",
    detailDesc: "Arabic Club SCI fokus pada penguatan empat keterampilan bahasa Arab: istima' (mendengar), kalam (berbicara), qira'ah (membaca), dan kitabah (menulis). Santri diajak berlatih muhadatsah yaumiyyah dalam suasana yang interaktif.\n\nProgram unggulan meliputi Arabic Day wajib, lomba pidato bahasa Arab, serta persiapan menuju kompetisi bahasa Arab tingkat nasional dan internasional.",
    schedule: "Rabu & Sabtu Sore",
    image: ekskulArabic,
    icon: <Languages className="w-6 h-6" />,
    colorClass: "text-emerald-600",
    bgClass: "bg-emerald-50",
  },
  {
    id: 12,
    title: "Paskibra",
    category: ["olahraga", "leadership"],
    categoryLabel: "Olahraga & Leadership",
    description: "Membentuk karakter disiplin, kerja sama tim, dan jiwa kepemimpinan melalui latihan ketangkasan baris-berbaris.",
    detailDesc: "Paskibra SCI fokus pada penguatan fisik, mental, kepemimpinan (leadership), dan rasa cinta tanah air. Santri diajak berlatih Peraturan Baris-Berbaris (PBB) baku, formasi variasi, serta tata upacara dalam lingkungan yang melatih ketahanan dan kedisiplinan tinggi.\n\nProgram unggulan meliputi diklat kepemimpinan, tugas pengibaran bendera pada upacara hari besar nasional, serta persiapan intensif menuju kompetisi PBB variasi di tingkat regional maupun nasional.",
    schedule: "Selasa Sore",
    image: ekskulPaskibra,
    icon: <Flag className="w-6 h-6" />,
    colorClass: "text-cyan-600",
    bgClass: "bg-cyan-50",
  },
  {
    id: 13,
    title: "Pramuka",
    category: ["olahraga", "leadership"],
    categoryLabel: "Olahraga & Leadership",
    description: "Membangun kemandirian, karakter tangguh, dan kepedulian sosial melalui pendidikan kepramukaan yang berkarakter.",
    detailDesc: "Pramuka SCI fokus pada penguatan nilai-nilai Dasadharma, keterampilan bertahan hidup (survival skills), pionering (tali-temali), dan sandi-sandi organisasi. Santri dibentuk menjadi pribadi yang mandiri, adaptif, serta memiliki jiwa korsa dan kepemimpinan yang kuat.\n\nProgram unggulan meliputi Perkemahan Sabtu-Minggu (Persami), penjelajahan alam (hiking), aksi bakti sosial masyarakat, serta partisipasi dalam Jambore dan Raimuna.",
    schedule: "Selasa Sore",
    image: ekskulPramuka,
    icon: <Shield className="w-6 h-6" />,
    colorClass: "text-SaddleBrown-600",
    bgClass: "bg-SaddleBrown-50",
  },
];

const filters: { label: string; value: Category }[] = [
  { label: "Semua Klub", value: "all" },
  { label: "Olahraga", value: "olahraga" },
  { label: "STEM", value: "stem" },
  { label: "Seni & Bahasa", value: "seni" },
  { label: "Leadership", value: "leadership" },
  { label: "Akademik", value: "akademik" },
];

const videoTestimonials = [
  {
    name: "Zaid Al-Fatih",
    role: "Ketua STEM Club — MA SCI",
    videoId: "dQw4w9WgXcQ",
    description: "Cerita Zaid tentang bagaimana coding di SCI membuka jalan dakwah digital.",
  },
  {
    name: "Aisyah Zahra",
    role: "Anggota English Club — MTs SCI",
    videoId: "jNQXAC9IVRw",
    description: "Perjalanan Aisyah meningkatkan kepercayaan diri melalui English Club.",
  },
  {
    name: "Muhammad Farhan",
    role: "Ketua OSIS — MA SCI",
    videoId: "9bZkp7q19f0",
    description: "Pengalaman Farhan memimpin organisasi dan mengembangkan karakter.",
  },
];

const iconMap: Record<string, React.ReactNode> = {
  Target: <Target className="w-6 h-6" />,
  Code: <Code className="w-6 h-6" />,
  Mic: <Mic className="w-6 h-6" />,
  Wind: <Wind className="w-6 h-6" />,
  Cpu: <Cpu className="w-6 h-6" />,
  Palette: <Palette className="w-6 h-6" />,
  Users: <Users className="w-6 h-6" />,
  BookOpen: <BookOpen className="w-6 h-6" />,
  Calculator: <Calculator className="w-6 h-6" />,
  Languages: <Languages className="w-6 h-6" />,
  Sparkles: <Sparkles className="w-6 h-6" />,
};

const Ekstrakurikuler = () => {
  const [activeFilter, setActiveFilter] = useState<Category>("all");
  const [selectedItem, setSelectedItem] = useState<ExtraItem | null>(null);
  const [dbItems, setDbItems] = useState<ExtraItem[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const { data } = await supabase
        .from("extracurriculars")
        .select("*")
        .eq("is_active", true)
        .order("sort_order");
      if (data && data.length > 0) {
        setDbItems(data.map((d, i) => ({
          id: i + 100,
          title: d.title,
          category: (d.category || []) as Category[],
          categoryLabel: d.category_label || "",
          description: d.description || "",
          detailDesc: d.detail_desc || "",
          schedule: d.schedule || "",
          image: d.image_url || "",
          icon: iconMap[d.icon_name || "Sparkles"] || <Sparkles className="w-6 h-6" />,
          colorClass: d.color_class || "text-primary",
          bgClass: d.bg_class || "bg-primary/10",
        })));
      }
      setLoading(false);
    };
    fetchData();
  }, []);

  const itemsToShow = dbItems || extraItems;

  const filteredItems = activeFilter === "all"
    ? itemsToShow
    : itemsToShow.filter((item) => item.category.includes(activeFilter));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <header className="bg-primary text-primary-foreground pt-32 pb-32 relative overflow-hidden text-center">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_50%,hsl(var(--accent))_0%,transparent_60%)]" />
        <div className="container mx-auto px-6 relative z-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-foreground/10 border border-primary-foreground/20 rounded-full text-accent text-[10px] font-black uppercase tracking-widest mb-6"
          >
            <Sparkles className="w-3 h-3" /> Beyond Academic Excellence
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-black mb-6 tracking-tight leading-tight"
          >
            Eksplorasi <span className="text-accent">Bakat</span> Wujudkan Prestasi
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg sm:text-xl text-primary-foreground/80 font-medium leading-relaxed mb-8 text-balance"
          >
            Setiap santri memiliki keunikan. Di SCI, kami menyediakan wadah bagi mereka untuk mengasah keterampilan hidup, ketangkasan fisik, dan kecakapan STEM masa depan.
          </motion.p>
        </div>
      </header>

      {/* Filter */}
      <section className="container mx-auto px-6 -mt-8 relative z-20">
        <div className="bg-card p-4 rounded-3xl shadow-xl border border-border flex justify-center">
          <div className="flex flex-wrap justify-center gap-2">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                className={`px-4 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${
                  activeFilter === f.value
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-secondary text-muted-foreground hover:bg-primary/10 hover:text-primary"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <main className="container mx-auto px-6 py-20">
        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
        ) : (
        <AnimatePresence mode="wait">
          {filteredItems.length > 0 ? (
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredItems.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: i * 0.08 }}
                  className="group"
                >
                  <div className="bg-card rounded-3xl p-4 border border-border shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all duration-400 flex flex-col h-full">
                    <div className="aspect-video rounded-2xl mb-6 relative overflow-hidden">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                      <div className="absolute top-4 right-4 w-10 h-10 bg-card/80 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-sm">
                        <span className={item.colorClass}>{item.icon}</span>
                      </div>
                    </div>
                    <div className="px-4 pb-4 flex flex-col flex-1">
                      <span className={`text-[10px] font-black ${item.colorClass} uppercase tracking-widest mb-2`}>
                        {item.categoryLabel}
                      </span>
                      <h3 className="text-xl font-black mb-3 text-foreground tracking-tight">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">
                        {item.description}
                      </p>
                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <span className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground">
                          <Calendar className="w-3 h-3" /> {item.schedule}
                        </span>
                        <button
                          onClick={() => setSelectedItem(item)}
                          className={`${item.colorClass} font-black text-xs uppercase tracking-widest flex items-center gap-1`}
                        >
                          Detail <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-32 text-center space-y-4"
            >
              <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto text-muted-foreground">
                <SearchX className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-black text-foreground">Kategori ini belum tersedia</h4>
              <p className="text-muted-foreground">Kami akan segera menambahkan klub minat bakat baru untuk kategori ini.</p>
            </motion.div>
          )}
        </AnimatePresence>
        )}
      </main>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-foreground/60 backdrop-blur-md"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="bg-card w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="h-40 bg-primary relative flex items-center justify-center">
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-6 right-8 text-primary-foreground/50 hover:text-primary-foreground transition-colors"
                >
                  <X className="w-8 h-8" />
                </button>
                <div className="w-24 h-24 bg-card rounded-3xl shadow-xl flex items-center justify-center text-primary">
                  {selectedItem.icon}
                </div>
              </div>
              <div className="p-10 lg:p-14 space-y-6">
                <div className="space-y-2">
                  <span className={`text-[10px] font-black ${selectedItem.colorClass} uppercase tracking-[0.2em]`}>
                    {selectedItem.categoryLabel}
                  </span>
                  <h3 className="text-3xl lg:text-4xl font-black text-foreground tracking-tight">
                    {selectedItem.title}
                  </h3>
                </div>
                <div className="text-muted-foreground leading-relaxed font-medium text-lg whitespace-pre-line">
                  {selectedItem.detailDesc}
                </div>
                <div className="pt-8 border-t border-border flex items-center justify-center">
                  <div className="flex items-center gap-3 text-muted-foreground font-bold text-lg">
                    <Calendar className="w-6 h-6 text-primary" />
                    <span>{selectedItem.schedule}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Prestasi Section */}
      <section className="py-24 bg-card border-t border-border">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16 space-y-4"
          >
            <h2 className="text-3xl lg:text-5xl font-black text-foreground tracking-tight leading-tight">
              Prestasi dari <span className="text-primary underline decoration-accent decoration-4 underline-offset-8">Minat & Bakat</span>
            </h2>
            <p className="text-lg text-muted-foreground font-medium max-w-2xl mx-auto">
              Ekskul bukan sekadar pengisi waktu, tapi jembatan menuju prestasi di kancah nasional dan internasional.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { icon: <Trophy className="w-5 h-5" />, iconClass: "bg-accent text-accent-foreground", title: "Juara 1 Panahan Jawa Barat", desc: "Diraih oleh santri MTs SCI di ajang Open Archery 2025." },
              { icon: <Award className="w-5 h-5" />, iconClass: "bg-primary text-primary-foreground", title: "Top 10 National Robotics Competition", desc: "Inovasi Robot Pemilah Sampah karya tim STEM Club MA SCI." },
              { icon: <Trophy className="w-5 h-5" />, iconClass: "bg-emerald-100 text-emerald-600", title: "Juara 2 Pidato Bahasa Arab Nasional", desc: "Santri MA SCI meraih perak di Musabaqah Khitobah tingkat nasional 2025." },
              { icon: <Award className="w-5 h-5" />, iconClass: "bg-blue-100 text-blue-600", title: "Medali Emas Olimpiade Matematika", desc: "Tim Math Club MTs SCI berhasil meraih emas di KSN Matematika 2025." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 p-6 bg-secondary rounded-3xl border border-border"
              >
                <div className={`w-12 h-12 ${item.iconClass} rounded-2xl flex items-center justify-center shrink-0 shadow-lg`}>
                  {item.icon}
                </div>
                <div>
                  <h5 className="font-black text-foreground">{item.title}</h5>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16 space-y-4"
          >
            <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Kata Mereka</span>
            <h2 className="text-3xl lg:text-5xl font-black text-foreground tracking-tight">
              Testimoni <span className="text-accent">Video Santri</span>
            </h2>
            <p className="text-lg text-muted-foreground font-medium max-w-2xl mx-auto">
              Saksikan langsung cerita santri yang merasakan manfaat luar biasa dari kegiatan ekstrakurikuler di SCI.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {videoTestimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-card rounded-3xl overflow-hidden border border-border shadow-sm group"
              >
                <div className="aspect-video relative">
                  <iframe
                    src={`https://www.youtube.com/embed/${t.videoId}`}
                    title={`Testimoni ${t.name}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
                <div className="p-6 text-center space-y-2">
                  <h4 className="font-black text-foreground text-lg">{t.name}</h4>
                  <p className="text-[10px] font-black text-primary uppercase tracking-widest">{t.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed pt-2">{t.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Ekstrakurikuler;
