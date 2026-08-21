import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Cpu, Gauge, Users, BookOpenCheck, ClipboardList, Mic, ShoppingCart,
  ExternalLink, SearchX, Rocket
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import AlumniTestimonialSlider from "@/components/aplikasi/AlumniTestimonialSlider";

type AppItem = {
  id: number;
  categories: string[];
  badge: string;
  badgeColor: string;
  bgColor: string;
  iconColor: string;
  icon: React.ElementType;
  categoryLabel: string;
  categoryColor: string;
  developer: string;
  title: string;
  description: string;
  footerText: string;
  buttonText: string;
  buttonStyle: "primary" | "outline" | "custom";
  buttonColor?: string;
};

const apps: AppItem[] = [
  {
    id: 1,
    categories: ["manajemen"],
    badge: "Internal",
    badgeColor: "bg-accent text-accent-foreground",
    bgColor: "bg-primary",
    iconColor: "text-accent",
    icon: Gauge,
    categoryLabel: "Manajemen Staf",
    categoryColor: "text-primary",
    developer: "Dev: Guru IT",
    title: "SCI EOS Dashboard",
    description: "Sistem pemantauan KPI dan operasional sekolah berbasis Entrepreneurial Operating System (EOS) untuk menjamin kualitas pengajaran.",
    footerText: "",
    buttonText: "Akses Sistem",
    buttonStyle: "primary",
  },
  {
    id: 2,
    categories: ["santri"],
    badge: "Karya Siswa",
    badgeColor: "bg-blue-400 text-white",
    bgColor: "bg-blue-900",
    iconColor: "text-blue-300",
    icon: Users,
    categoryLabel: "Keseharian Santri",
    categoryColor: "text-blue-600",
    developer: "Dev: STEM Club",
    title: "Smart Queue System",
    description: "Aplikasi manajemen antrian makan dan laundry di asrama untuk menumbuhkan budaya respek terhadap waktu.",
    footerText: "Platform: Web App",
    buttonText: "Lihat Demo",
    buttonStyle: "outline",
    buttonColor: "border-blue-900 text-blue-900 hover:bg-blue-50",
  },
  {
    id: 3,
    categories: ["akademik"],
    badge: "Akademik",
    badgeColor: "bg-primary/80 text-primary-foreground",
    bgColor: "bg-primary/80",
    iconColor: "text-accent",
    icon: BookOpenCheck,
    categoryLabel: "Sistem Akademik",
    categoryColor: "text-primary",
    developer: "Dev: Tim Kurikulum",
    title: "SCI Tahfidz Tracker",
    description: "Portal pelaporan progres hafalan harian santri yang dapat diakses langsung oleh orang tua secara real-time.",
    footerText: "Sync with Mobile App",
    buttonText: "Buka Portal",
    buttonStyle: "primary",
  },
  {
    id: 4,
    categories: ["publik"],
    badge: "Publik",
    badgeColor: "bg-accent text-accent-foreground",
    bgColor: "bg-foreground",
    iconColor: "text-primary",
    icon: ClipboardList,
    categoryLabel: "Layanan Publik",
    categoryColor: "text-muted-foreground",
    developer: "Dev: Staf IT",
    title: "Portal PPDB Terintegrasi",
    description: "Sistem pendaftaran dan seleksi calon santri baru yang transparan, mudah, dan paperless.",
    footerText: "Live TA 2026/2027",
    buttonText: "Daftar Sekarang",
    buttonStyle: "custom",
    buttonColor: "bg-foreground text-background hover:opacity-90",
  },
  {
    id: 5,
    categories: ["akademik", "santri"],
    badge: "Beta Testing",
    badgeColor: "bg-background text-orange-600",
    bgColor: "bg-orange-600",
    iconColor: "text-white",
    icon: Mic,
    categoryLabel: "Karya Siswa",
    categoryColor: "text-orange-600",
    developer: "Dev: MA SCI STEM",
    title: "Al-Mushlih AI",
    description: "Prototipe pendeteksi makhraj huruf hijaiyah berbasis Artificial Intelligence untuk asisten murojaah mandiri.",
    footerText: "Award Winning Project",
    buttonText: "Lihat Proyek",
    buttonStyle: "outline",
    buttonColor: "border-orange-600 text-orange-600 hover:bg-orange-50",
  },
  {
    id: 6,
    categories: ["manajemen", "santri"],
    badge: "Operational",
    badgeColor: "bg-primary text-primary-foreground",
    bgColor: "bg-primary/70",
    iconColor: "text-white",
    icon: ShoppingCart,
    categoryLabel: "Keseharian Santri",
    categoryColor: "text-primary",
    developer: "Dev: Tim ICT",
    title: "E-Kantin SCI Card",
    description: "Sistem transaksi non-tunai (cashless) menggunakan smart card untuk jajan santri di area sekolah.",
    footerText: "Cashless Ecosystem",
    buttonText: "Cek Saldo",
    buttonStyle: "custom",
    buttonColor: "bg-primary/80 text-primary-foreground hover:opacity-90",
  },
];

const filterCategories = [
  { key: "all", label: "Semua Sistem" },
  { key: "akademik", label: "Akademik" },
  { key: "manajemen", label: "Manajemen & Staf" },
  { key: "santri", label: "Keseharian Santri" },
  { key: "publik", label: "Layanan Publik" },
];

const Aplikasi = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredApps = useMemo(() => {
    if (activeFilter === "all") return apps;
    return apps.filter((app) => app.categories.includes(activeFilter));
  }, [activeFilter]);

  return (
    <div className="min-h-screen bg-secondary text-foreground">
      <Navbar />

      {/* Hero */}
      <header className="bg-primary text-primary-foreground pt-32 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        </div>
        <div className="container mx-auto px-6 relative z-10 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-foreground/10 border border-primary-foreground/20 rounded-full text-primary-foreground/80 text-[10px] font-black uppercase tracking-widest mb-6"
          >
            <Cpu className="w-3 h-3" /> In-House Technology Ecosystem
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl lg:text-7xl font-black mb-6 tracking-tight leading-tight"
          >
            Inovasi Digital <span className="text-accent">Karya Mandiri</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-primary-foreground/80 font-medium leading-relaxed text-balance"
          >
            Showcase aplikasi cerdas yang dikembangkan oleh kolaborasi Guru dan Siswa SCI untuk efisiensi sekolah dan kebermanfaatan umat.
          </motion.p>
        </div>
      </header>

      {/* Filter Bar */}
      <section className="container mx-auto px-6 -mt-12 relative z-20">
        <div className="bg-background p-4 rounded-[2.5rem] shadow-xl border border-border overflow-hidden">
          <div className="flex flex-nowrap md:flex-wrap justify-start md:justify-center gap-3 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
            {filterCategories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveFilter(cat.key)}
                className={`whitespace-nowrap px-6 py-4 border rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${
                  activeFilter === cat.key
                    ? "bg-primary text-primary-foreground border-primary shadow-lg"
                    : "bg-background text-muted-foreground border-border hover:border-primary hover:text-primary"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Apps Grid */}
      <main className="container mx-auto px-6 py-24">
        <AnimatePresence mode="wait">
          {filteredApps.length > 0 ? (
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
            >
              {filteredApps.map((app, i) => (
                <motion.div
                  key={app.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="group bg-background rounded-[3rem] p-4 border border-border shadow-sm flex flex-col hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
                >
                  {/* Card Header */}
                  <div className={`h-56 ${app.bgColor} rounded-[2.5rem] mb-8 relative overflow-hidden flex items-center justify-center`}>
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
                    <div className={`w-20 h-20 bg-primary-foreground/10 rounded-3xl flex items-center justify-center ${app.iconColor} border border-primary-foreground/20`}>
                      <app.icon className="w-10 h-10" />
                    </div>
                    <div className="absolute top-6 left-6">
                      <span className={`px-3 py-1 ${app.badgeColor} text-[9px] font-black uppercase tracking-widest rounded-lg`}>
                        {app.badge}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="px-6 pb-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <span className={`text-[10px] font-black ${app.categoryColor} uppercase tracking-widest`}>
                        {app.categoryLabel}
                      </span>
                      <span className="text-[10px] font-bold text-muted-foreground">{app.developer}</span>
                    </div>
                    <h3 className="text-2xl font-black mb-3 text-foreground tracking-tight">{app.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-8">{app.description}</p>

                    {/* Card Footer */}
                    <div className="mt-auto pt-6 border-t border-border flex items-center justify-between">
                      {app.footerText ? (
                        <span className="text-[10px] font-bold text-muted-foreground italic">{app.footerText}</span>
                      ) : (
                        <div className="flex -space-x-3">
                          <div className="w-8 h-8 rounded-full bg-muted border-2 border-background flex items-center justify-center text-[8px] font-bold text-muted-foreground">G1</div>
                          <div className="w-8 h-8 rounded-full bg-muted border-2 border-background flex items-center justify-center text-[8px] font-bold text-muted-foreground">G2</div>
                        </div>
                      )}
                      <button
                        className={`px-6 py-3 font-black text-xs uppercase tracking-widest rounded-xl transition-all flex items-center gap-2 ${
                          app.buttonStyle === "primary"
                            ? "bg-primary text-primary-foreground hover:opacity-90 shadow-md"
                            : app.buttonStyle === "outline"
                            ? `border-2 ${app.buttonColor}`
                            : app.buttonColor
                        }`}
                      >
                        {app.buttonText}
                        {app.buttonStyle === "primary" && <ExternalLink className="w-4 h-4" />}
                      </button>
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
              <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto text-muted-foreground">
                <SearchX className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-black text-foreground">Belum ada aplikasi di kategori ini</h4>
              <p className="text-muted-foreground">Tim developer kami sedang merancang inovasi baru.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* CTA Section */}
      <section className="py-24 container mx-auto px-6">
        <div className="bg-background border-2 border-primary rounded-[4rem] p-10 lg:p-20 relative overflow-hidden shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="lg:w-3/5 space-y-6">
            <div className="inline-block px-6 py-2 bg-accent text-accent-foreground rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
              Pendaftaran TA 2026/2027
            </div>
            <h2 className="text-4xl lg:text-6xl font-black tracking-tight leading-tight text-foreground">
              Siap Menjadi Inovator Masa Depan Bersama MA SCI?
            </h2>
            <p className="text-xl text-muted-foreground font-medium max-w-2xl leading-relaxed">
              Ekosistem digital ini adalah bukti nyata kualitas pendidikan kami. Bergabunglah dengan Madrasah Aliyah Sekolah Cinta Ilmu dan bangun portofolio teknologi Anda sendiri sebagai bekal karir digital yang berkah.
            </p>
            <Link
              to="/daftar"
              className="inline-flex px-12 py-5 bg-primary text-primary-foreground font-black rounded-[2.5rem] hover:opacity-90 transition-all shadow-xl uppercase tracking-widest text-sm items-center gap-3"
            >
              <Rocket className="w-5 h-5" /> Daftar MA SCI Sekarang
            </Link>
          </div>
          <div className="lg:w-2/5 w-full">
            <AlumniTestimonialSlider />
          </div>
          <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none" />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Aplikasi;
