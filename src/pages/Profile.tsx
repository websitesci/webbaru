import { motion } from "framer-motion";
import { 
  Award, Eye, Flag, Users, Cpu, Heart, Sparkles, Leaf, 
  Globe, Clock, ShieldCheck, BrainCircuit, MessageSquare, 
  CheckSquare, BookMarked, Quote, Anchor
} from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { Link } from "react-router-dom";
import sejarahImg from "@/assets/profile-sejarah.jpg";

const stats = [
  { value: "15 Thn", label: "Pengabdian" },
  { value: "CRAFTS", label: "Sistem Budaya" },
  { value: "Green", label: "Budaya Lingkungan" },
  { value: "A Grade", label: "Standar Mutu" },
];

const timeline = [
  { year: "2010", icon: Flag, title: "Pendirian MI SCI", desc: "Membangun fondasi karakter dan adab anak sejak usia sekolah dasar.", primary: true },
  { year: "2015", icon: Users, title: "Peluncuran MTs SCI", desc: "Fokus pada eksplorasi bakat remaja dan penguatan mental tangguh.", primary: false },
  { year: "2020", icon: Cpu, title: "Inovasi MA STEM", desc: "Integrasi teknologi digital tingkat lanjut untuk kemandirian santri.", primary: true },
];

const visionCards = [
  { icon: Heart, title: "Ramah Anak", desc: "Lingkungan belajar yang aman, penuh kasih, dan bebas dari rasa takut." },
  { icon: Sparkles, title: "Kreatif & Inovatif", desc: "Mendorong daya cipta santri melalui proyek teknologi dan seni." },
  { icon: Leaf, title: "Berbudaya Lingkungan", desc: "Menanamkan cinta lingkungan sebagai bagian integral dari ibadah." },
  { icon: Users, title: "Kontribusi Sosial", desc: "Lulusan yang siap memberikan manfaat nyata bagi umat dan bangsa." },
];

const craftsValues = [
  { letter: "C", icon: Globe, title: "Citizenship", desc: "Kerjasama tim dan kepedulian tinggi terhadap sesama serta alam sekitar.", bgColor: "bg-primary" },
  { letter: "R", icon: Clock, title: "Respek", desc: "Menghargai waktu dan membudayakan 5S (Senyum, Salam, Sapa, Sopan, Santun).", bgColor: "bg-accent" },
  { letter: "A", icon: ShieldCheck, title: "Amanah", desc: "Bertanggung jawab penuh dan selalu memberikan upaya terbaik (Do The Best).", bgColor: "bg-primary/20" },
  { letter: "F", icon: BrainCircuit, title: "Fathonah", desc: "Cerdas secara intelektual, mampu berpikir kritis sekaligus kreatif dalam solusi.", bgColor: "bg-foreground" },
  { letter: "T", icon: MessageSquare, title: "Tabligh", desc: "Komunikasi efektif dan inspiratif dalam menyampaikan nilai-nilai kebenaran.", bgColor: "bg-primary/80" },
  { letter: "S", icon: CheckSquare, title: "Siddiq", desc: "Menjunjung tinggi kejujuran sebagai integritas tertinggi dalam berbuat dan berucap.", bgColor: "bg-destructive" },
];

const Profile = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <header className="bg-primary text-primary-foreground pt-32 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        </div>
        <div className="container mx-auto px-6 relative z-10 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent/20 border border-accent/30 rounded-full text-accent text-[10px] font-black uppercase tracking-widest mb-6"
          >
            <Award className="w-3 h-3" /> Otoritas Pendidikan Sehat & Inovatif
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl lg:text-7xl font-black mb-6 tracking-tight leading-tight"
          >
            Mencetak Insan <span className="text-accent">Kreatif & Cerdas</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-primary-foreground/80 font-medium leading-relaxed mb-8 text-balance"
          >
            Sekolah Cinta Ilmu (SCI) berdedikasi membangun karakter baik yang mencintai ilmu pengetahuan untuk memberikan kontribusi positif bagi masyarakat.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <a href="#visi" className="inline-block px-8 py-4 bg-accent text-accent-foreground font-black rounded-2xl hover:opacity-90 transition-all shadow-xl text-xs uppercase tracking-widest">
              Eksplorasi Visi Kami
            </a>
          </motion.div>
        </div>
      </header>

      {/* Stats Section */}
      <section className="py-12 bg-background border-b border-border">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="space-y-1"
              >
                <h4 className="text-4xl font-black text-primary">{stat.value}</h4>
                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sejarah Section */}
      <section className="py-32 container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-[4rem] bg-primary aspect-square overflow-hidden shadow-2xl relative">
              <img src={sejarahImg} alt="Sejarah SCI" className="w-full h-full object-cover opacity-90 mix-blend-overlay" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
            </div>
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -right-10 bg-background p-8 rounded-[2.5rem] shadow-2xl border border-border"
            >
              <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-primary-foreground mx-auto mb-4">
                <Anchor className="w-5 h-5" />
              </div>
              <p className="text-[10px] font-black uppercase tracking-widest text-primary leading-tight text-center">
                Terpercaya <br /> Sejak 2010
              </p>
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div className="space-y-6">
              <h2 className="text-4xl lg:text-5xl font-black text-foreground tracking-tight leading-tight">
                Menanamkan <span className="text-primary">Cinta Ilmu</span> Sedini Mungkin
              </h2>
              <p className="text-lg text-muted-foreground font-medium leading-relaxed">
                Sekolah Cinta Ilmu (SCI) lahir dari keinginan luhur untuk menciptakan ekosistem pendidikan yang menjunjung tinggi adab sebelum ilmu. Kami percaya setiap anak adalah unik dan memiliki potensi kreatif yang harus diasah.
              </p>
              <p className="text-lg text-muted-foreground font-medium leading-relaxed">
                Melalui pendekatan ramah anak dan budaya lingkungan yang sehat, kami membimbing santri untuk tidak hanya mahir secara intelektual, tetapi juga memiliki kepekaan sosial sebagai wujud syukur kepada Sang Pencipta.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-32 bg-secondary border-y border-border overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-4xl lg:text-6xl font-black text-foreground tracking-tight">Milestones Kami</h2>
            <p className="text-lg text-muted-foreground font-medium">Sejarah panjang dalam berinovasi dan berkhidmat untuk pendidikan umat.</p>
          </div>
          <div className="relative max-w-5xl mx-auto">
            {/* Timeline line */}
            <div className="absolute left-1/2 -translate-x-1/2 w-0.5 h-full bg-border hidden md:block" />
            <div className="absolute left-[31px] w-0.5 h-full bg-border md:hidden" />

            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className={`relative flex flex-col md:flex-row items-center justify-between mb-24 ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className={`hidden md:block w-[45%] ${i % 2 === 1 ? 'text-left pl-12' : 'text-right pr-12'} text-5xl font-black text-muted-foreground/20`}>
                  {item.year}
                </div>
                <div className={`absolute left-1/2 -translate-x-1/2 md:relative md:left-auto md:translate-x-0 w-16 h-16 ${item.primary ? 'bg-primary text-primary-foreground' : 'bg-accent text-accent-foreground'} rounded-full border-4 border-background shadow-xl flex items-center justify-center z-10`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <div className={`w-full md:w-[45%] ${i % 2 === 1 ? 'pr-12' : 'pl-12'} mt-8 md:mt-0`}>
                  <div className="bg-background p-8 rounded-[2.5rem] shadow-sm border border-border hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300">
                    <h5 className="text-xl font-black text-primary mb-2">{item.title}</h5>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Visi Section */}
      <section id="visi" className="py-32 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 mb-32">
            <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center text-accent-foreground mx-auto shadow-xl">
              <Eye className="w-8 h-8" />
            </div>
            <h2 className="text-xs font-black uppercase tracking-[0.4em] text-accent">Visi Sekolah Kami</h2>
            <div className="space-y-12">
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl lg:text-5xl font-black leading-tight tracking-tight text-balance"
              >
                1. Menghasilkan insan kreatif yang berkarakter baik, cerdas dan mencintai ilmu pengetahuan, untuk kontribusi positif bagi Masyarakat.
              </motion.h3>
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-3xl lg:text-5xl font-black leading-tight tracking-tight text-balance"
              >
                2. Menjadi Lembaga Pendidikan ramah anak yang sehat, inovatif dan berbudaya lingkungan.
              </motion.h3>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {visionCards.map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 bg-primary-foreground/5 rounded-[2.5rem] border border-primary-foreground/10 hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 bg-primary-foreground/10 rounded-xl flex items-center justify-center mb-6 text-accent">
                  <card.icon className="w-5 h-5" />
                </div>
                <h4 className="font-black text-lg mb-4">{card.title}</h4>
                <p className="text-primary-foreground/70 text-sm leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CRAFTS Section */}
      <section className="py-32 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
            <h2 className="text-4xl lg:text-6xl font-black text-foreground tracking-tight uppercase">
              Budaya <span className="text-primary">CRAFTS</span>
            </h2>
            <p className="text-lg text-muted-foreground font-medium">
              Enam pilar identitas perilaku santri Sekolah Cinta Ilmu.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {craftsValues.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 bg-secondary rounded-[3rem] border border-border hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300"
              >
                <div className={`w-14 h-14 ${item.bgColor} rounded-2xl flex items-center justify-center ${item.bgColor === 'bg-accent' ? 'text-accent-foreground' : item.bgColor === 'bg-primary/20' ? 'text-primary' : 'text-primary-foreground'} mb-8`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <h4 className="text-2xl font-black mb-4 uppercase text-primary">{item.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed font-medium">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Magnet Section */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="bg-primary rounded-[4rem] p-10 lg:p-16 text-primary-foreground relative overflow-hidden shadow-2xl flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 space-y-8">
              <div className="w-20 h-20 bg-accent rounded-3xl flex items-center justify-center text-accent-foreground shadow-xl">
                <BookMarked className="w-10 h-10" />
              </div>
              <h3 className="text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                Gratis: E-Book Membangun Karakter CRAFTS di Rumah
              </h3>
              <p className="text-primary-foreground/90 text-lg font-medium">
                Membantu orang tua menerapkan langkah praktis menumbuhkan enam pilar karakter utama dalam keseharian anak.
              </p>
            </div>
            <div className="lg:w-1/2 w-full space-y-4">
              <div className="bg-primary-foreground/10 p-10 rounded-[3rem] border border-primary-foreground/20 space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-primary-foreground/70">
                    Nomor WhatsApp Aktif
                  </label>
                  <input
                    type="text"
                    placeholder="Kirim link ke nomor WA saya"
                    className="w-full px-8 py-5 rounded-2xl bg-primary-foreground/5 border border-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/40 font-bold outline-none focus:bg-primary-foreground/20 transition-all"
                  />
                </div>
                <button className="w-full py-5 bg-accent text-accent-foreground font-black rounded-2xl hover:opacity-90 transition-all shadow-xl uppercase tracking-widest text-sm">
                  Unduh Sekarang
                </button>
              </div>
            </div>
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-primary-foreground/10 rounded-full blur-[120px]" />
          </div>
        </div>
      </section>

      {/* Spiritual Foundation Section */}
      <section className="py-24 bg-background overflow-hidden relative">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <Quote className="w-12 h-12 text-muted mx-auto" />
            <div className="space-y-8">
              <p className="font-serif text-4xl md:text-5xl text-primary leading-loose" dir="rtl">
                يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ
              </p>
              <div className="space-y-4">
                <p className="text-2xl md:text-3xl font-black text-foreground tracking-tight leading-relaxed italic">
                  "Allah akan meninggikan orang-orang yang beriman di antaramu dan orang-orang yang diberi ilmu pengetahuan beberapa derajat."
                </p>
                <p className="text-sm font-bold text-muted-foreground uppercase tracking-[0.3em]">
                  — QS. Al-Mujadilah: 11
                </p>
              </div>
            </div>
            <div className="pt-12 border-t border-border max-w-2xl mx-auto">
              <p className="text-muted-foreground font-medium leading-relaxed">
                Ayat ini menjadi napas utama visi kami: mencetak generasi cerdas yang mencintai ilmu pengetahuan untuk mencapai ketinggian derajat di mata Allah dan membawa kemaslahatan bagi sesama.
              </p>
            </div>
          </div>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -z-10" />
      </section>

      {/* Final CTA Section */}
      <section className="py-32 container mx-auto px-6">
        <div className="bg-background border-2 border-primary rounded-[4rem] p-10 lg:p-20 relative overflow-hidden shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-16">
          <div className="lg:w-3/5 space-y-8">
            <div className="inline-flex items-center gap-2 text-primary font-black text-sm uppercase tracking-widest">
              <Sparkles className="w-4 h-4" /> Seleksi Pendaftaran Terbatas
            </div>
            <h2 className="text-4xl lg:text-7xl font-black tracking-tight leading-tight text-foreground">
              Siap Menjadi Keluarga Besar SCI?
            </h2>
            <p className="text-xl text-muted-foreground font-medium max-w-2xl leading-relaxed">
              Jadilah bagian dari institusi yang memprioritaskan insan kreatif dan budaya karakter CRAFTS. Titipkan amanah Anda kepada lembaga pendidikan yang ramah anak, inovatif, dan berbudaya lingkungan.
            </p>
          </div>
          <div className="lg:w-2/5 flex flex-col gap-4 w-full">
            <Link
              to="/daftar"
              className="w-full px-12 py-6 bg-primary text-primary-foreground font-black rounded-[2.5rem] hover:opacity-90 transition-all shadow-xl uppercase tracking-widest text-sm flex items-center justify-center gap-3"
            >
              <MessageSquare className="w-5 h-5" /> Konsultasi via WhatsApp
            </Link>
            <button className="w-full px-12 py-6 bg-background border-2 border-primary text-primary font-black rounded-[2.5rem] hover:bg-secondary transition-all uppercase tracking-widest text-sm shadow-inner">
              Unduh Katalog Sekolah
            </button>
          </div>
          <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none" />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Profile;
