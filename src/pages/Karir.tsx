import { motion } from "framer-motion";
import { Briefcase, MapPin, Clock, GraduationCap, Heart, Users, Send, BookOpen, Cpu, Award } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

type Vacancy = {
  id: number;
  title: string;
  department: string;
  type: string;
  requirements: string[];
  icon: React.ElementType;
};

const vacancies: Vacancy[] = [
  {
    id: 1,
    title: "Guru Matematika (MTs/MA)",
    department: "Akademik",
    type: "Full-time",
    icon: GraduationCap,
    requirements: [
      "S1/S2 Pendidikan Matematika",
      "Pengalaman mengajar minimal 2 tahun",
      "Menguasai Kurikulum Merdeka",
      "Bersedia tinggal di lingkungan sekolah (diutamakan)",
    ],
  },
  {
    id: 2,
    title: "Guru Bahasa Inggris (MI/MTs)",
    department: "Bahasa",
    type: "Full-time",
    icon: BookOpen,
    requirements: [
      "S1 Pendidikan Bahasa Inggris / Sastra Inggris",
      "Skor TOEFL min. 550 atau IELTS 6.5",
      "Kreatif dalam metode pengajaran",
      "Pengalaman mengajar anak usia SD-SMP",
    ],
  },
  {
    id: 3,
    title: "Koordinator IT & Lab Komputer",
    department: "STEM",
    type: "Full-time",
    icon: Cpu,
    requirements: [
      "S1 Teknik Informatika / Sistem Informasi",
      "Menguasai jaringan, server, dan troubleshooting",
      "Pengalaman mengelola lab komputer",
      "Mampu mengajar dasar coding untuk siswa",
    ],
  },
  {
    id: 4,
    title: "Ustadz/Ustadzah Tahfidz",
    department: "Tahfidz & Agama",
    type: "Full-time",
    icon: BookOpen,
    requirements: [
      "Hafal minimal 15 Juz (diutamakan 30 Juz)",
      "Memiliki sanad/ijazah Al-Qur'an",
      "Sabar dan telaten dalam membimbing santri",
      "S1 Pendidikan Agama Islam (diutamakan)",
    ],
  },
  {
    id: 5,
    title: "Konselor / Psikolog Sekolah",
    department: "Bimbingan Konseling",
    type: "Full-time",
    icon: Heart,
    requirements: [
      "S1/S2 Psikologi / Bimbingan Konseling",
      "Sertifikasi Psikolog atau Konselor (diutamakan)",
      "Pengalaman di bidang psikologi anak & remaja",
      "Memahami isu kesehatan mental siswa",
    ],
  },
  {
    id: 6,
    title: "Staf Administrasi & Keuangan",
    department: "Administrasi",
    type: "Full-time",
    icon: Users,
    requirements: [
      "S1 Akuntansi / Manajemen",
      "Menguasai Microsoft Office & software akuntansi",
      "Teliti, rapi, dan bertanggung jawab",
      "Pengalaman di bidang administrasi sekolah (diutamakan)",
    ],
  },
];

const benefits = [
  { icon: Heart, title: "Lingkungan Islami", desc: "Bekerja di lingkungan yang menjunjung tinggi nilai-nilai keislaman" },
  { icon: GraduationCap, title: "Pengembangan Diri", desc: "Pelatihan rutin, workshop, dan kesempatan studi lanjut" },
  { icon: Award, title: "Kompensasi Kompetitif", desc: "Gaji dan tunjangan yang kompetitif sesuai kompetensi" },
  { icon: Users, title: "Tim Solid", desc: "Kolaborasi dengan tenaga pendidik profesional dan berpengalaman" },
];

const Karir = () => {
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
            <Briefcase className="w-3 h-3" /> Bergabung Bersama Kami
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl lg:text-7xl font-black mb-6 tracking-tight leading-tight"
          >
            Karir di <span className="text-accent">Sekolah Cinta Ilmu</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-primary-foreground/80 font-medium leading-relaxed text-balance"
          >
            Jadilah bagian dari tim pendidik yang berdedikasi mencetak generasi Qur'ani yang cerdas dan berakhlak mulia.
          </motion.p>
        </div>
      </header>

      {/* Benefits */}
      <section className="py-16 bg-secondary border-b border-border">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-black text-foreground text-center mb-12 tracking-tight">Mengapa Bergabung dengan SCI?</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-background p-8 rounded-3xl border border-border text-center space-y-4 hover:-translate-y-1 transition-all"
              >
                <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center mx-auto text-primary-foreground">
                  <b.icon className="w-6 h-6" />
                </div>
                <h4 className="font-black text-foreground text-sm">{b.title}</h4>
                <p className="text-xs text-muted-foreground font-medium">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vacancies */}
      <section className="py-20">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-black text-foreground tracking-tight">Lowongan Terbuka</h2>
            <p className="text-lg text-muted-foreground font-medium">Temukan posisi yang sesuai dengan keahlian dan passion Anda.</p>
          </div>

          <div className="space-y-6">
            {vacancies.map((vacancy, i) => (
              <motion.div
                key={vacancy.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-background p-8 lg:p-10 rounded-[2rem] border border-border hover:-translate-y-1 hover:shadow-lg transition-all group"
              >
                <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    <vacancy.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1 space-y-3">
                    <div>
                      <h3 className="text-xl font-black text-foreground tracking-tight">{vacancy.title}</h3>
                      <div className="flex flex-wrap items-center gap-3 mt-2">
                        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground font-bold">
                          <Briefcase className="w-3 h-3" /> {vacancy.department}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground font-bold">
                          <Clock className="w-3 h-3" /> {vacancy.type}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground font-bold">
                          <MapPin className="w-3 h-3" /> Bandung
                        </span>
                      </div>
                    </div>
                    <ul className="grid md:grid-cols-2 gap-2">
                      {vacancy.requirements.map((req, idx) => (
                        <li key={idx} className="text-xs text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-0.5 shrink-0">•</span>
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href={`mailto:hrd@scibandung.sch.id?subject=Lamaran: ${vacancy.title}`}
                    className="shrink-0 px-8 py-4 bg-primary text-primary-foreground font-black rounded-2xl hover:opacity-90 transition-all uppercase tracking-widest text-xs flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" /> Lamar
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="bg-primary rounded-[3rem] p-10 lg:p-16 text-primary-foreground text-center space-y-6 relative overflow-hidden shadow-2xl">
            <h2 className="text-3xl lg:text-5xl font-black tracking-tight">Tidak Menemukan Posisi yang Sesuai?</h2>
            <p className="text-lg text-primary-foreground/80 font-medium max-w-2xl mx-auto">
              Kirimkan CV dan surat lamaran Anda. Kami akan menghubungi Anda ketika ada posisi yang cocok.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="mailto:hrd@scibandung.sch.id?subject=Lamaran Umum - SCI Bandung"
                className="px-10 py-5 bg-primary-foreground text-primary font-black rounded-2xl hover:-translate-y-1 transition-all shadow-xl uppercase tracking-widest text-sm flex items-center gap-2"
              >
                <Send className="w-5 h-5" /> Kirim CV
              </a>
              <Link
                to="/kontak"
                className="px-10 py-5 bg-primary-foreground/10 border-2 border-primary-foreground/30 text-primary-foreground font-black rounded-2xl hover:bg-primary-foreground/20 transition-all uppercase tracking-widest text-sm"
              >
                Hubungi Kami
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Karir;