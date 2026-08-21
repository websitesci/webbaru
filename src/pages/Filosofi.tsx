import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Heart, Compass, CheckCircle2, AlertTriangle, Users, ArrowRight, BookOpen, ShieldCheck } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

const values = [
  { icon: BookOpen, title: "Adab Sebelum Ilmu", desc: "Kami percaya akhlak dan adab adalah fondasi. Tanpa adab, ilmu menjadi liar dan tidak memberkahi pemiliknya." },
  { icon: Heart, title: "Cinta Belajar Sepanjang Hayat", desc: "Tujuan kami bukan sekadar lulus ujian, tapi menumbuhkan rasa rindu pada ilmu — seperti namanya: Sekolah Cinta Ilmu." },
  { icon: Users, title: "Kolaborasi Sekolah & Keluarga", desc: "Pendidikan terbaik lahir dari kemitraan erat. Sekolah bukan tempat penitipan; orang tua adalah guru pertama dan utama." },
  { icon: ShieldCheck, title: "Lingkungan yang Terjaga", desc: "Kami menjaga ekosistem belajar dari pengaruh negatif gawai, pergaulan, dan konten yang merusak fitrah anak." },
];

const fitFor = [
  "Keluarga yang ingin anaknya kuat dalam Al-Qur'an, akhlak, dan ibadah harian.",
  "Orang tua yang siap berkolaborasi aktif — hadir di pertemuan, mengikuti progres anak, dan mendukung program di rumah.",
  "Anak yang memiliki kemauan belajar dan terbuka pada pembiasaan adab.",
  "Keluarga yang menghargai proses bertahap, bukan hasil instan.",
  "Orang tua yang nyaman dengan pembatasan gawai dan media digital di lingkungan sekolah.",
];

const notFitFor = [
  "Keluarga yang mencari sekolah dengan target nilai akademik tinggi semata, tanpa porsi besar pada karakter dan diniyyah.",
  "Orang tua yang berharap sekolah dapat menyelesaikan seluruh tantangan pengasuhan tanpa keterlibatan rumah.",
  "Anak yang membutuhkan layanan pendidikan khusus (SLB) — kami belum memiliki fasilitas dan tenaga profesional yang memadai untuk itu.",
  "Keluarga yang keberatan dengan pembiasaan ibadah harian, dress code syar'i, dan pembatasan gawai.",
  "Orang tua yang mengharapkan anak hafal 30 juz dalam waktu singkat — target realistis kami minimal 5 juz selama 3 tahun untuk MA & Boarding.",
];

const expectations = [
  { title: "Hadir di Pertemuan Orang Tua", desc: "Minimal 2 kali per semester. Komunikasi rutin dengan wali kelas dan musyrif/musyrifah." },
  { title: "Dukung Pembiasaan di Rumah", desc: "Shalat berjamaah, tadarus, dan pembatasan gawai tetap dijalankan di rumah agar konsisten." },
  { title: "Sabar dengan Proses", desc: "Perubahan karakter butuh waktu. Percayakan proses dan hindari membandingkan dengan anak lain." },
  { title: "Terbuka pada Masukan", desc: "Komunikasi dua arah. Kami terbuka pada kritik, dan berharap orang tua juga terbuka pada masukan dari sekolah." },
];

const Filosofi = () => {
  return (
    <div className="overflow-x-hidden">
      <Navbar />

      {/* HERO */}
      <header className="relative bg-primary text-primary-foreground pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            className="max-w-4xl space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent/20 border border-accent/30 rounded-full text-accent text-[10px] font-black uppercase tracking-widest">
              <Compass className="w-4 h-4" /> Filosofi & Komitmen Kami
            </div>
            <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight text-balance">
              Pendidikan yang <span className="text-accent">Jujur</span> & Berkelanjutan
            </h1>
            <p className="text-xl font-medium opacity-90 leading-relaxed max-w-3xl">
              Kami percaya transparansi adalah bentuk hormat kepada keluarga. Halaman ini menjelaskan untuk siapa SCI dirancang — dan untuk siapa kami mungkin bukan pilihan terbaik.
            </p>
          </motion.div>
        </div>
      </header>

      {/* VALUES */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <motion.div className="max-w-3xl mb-16 space-y-4" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl lg:text-5xl font-black text-foreground tracking-tight">Nilai yang Kami Pegang</h2>
            <p className="text-lg text-muted-foreground font-medium">Empat prinsip yang menjadi kompas setiap keputusan pendidikan di SCI.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                className="p-10 bg-secondary rounded-[2.5rem] border border-border"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary">
                  <v.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-black mb-3 text-foreground">{v.title}</h3>
                <p className="text-muted-foreground font-medium leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FIT vs NOT FIT */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6">
          <motion.div className="max-w-3xl mb-16 space-y-4" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl lg:text-5xl font-black text-foreground tracking-tight">Apakah SCI Cocok untuk Keluarga Anda?</h2>
            <p className="text-lg text-muted-foreground font-medium">Sekolah yang baik bukan sekolah yang cocok untuk semua orang. Kami lebih baik berkata jujur di awal daripada mengecewakan di tengah jalan.</p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Fit */}
            <motion.div
              className="bg-background rounded-[2.5rem] p-10 border-2 border-primary/20"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-black text-foreground">SCI Cocok untuk:</h3>
              </div>
              <ul className="space-y-4">
                {fitFor.map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground font-medium leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Not Fit */}
            <motion.div
              className="bg-background rounded-[2.5rem] p-10 border-2 border-accent/30"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-accent/20 rounded-2xl flex items-center justify-center text-accent-foreground">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-black text-foreground">SCI Mungkin Kurang Cocok jika:</h3>
              </div>
              <ul className="space-y-4">
                {notFitFor.map((item) => (
                  <li key={item} className="flex gap-3">
                    <AlertTriangle className="w-5 h-5 text-accent-foreground flex-shrink-0 mt-0.5" />
                    <span className="text-foreground font-medium leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* EXPECTATIONS */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <motion.div className="max-w-3xl mb-16 space-y-4" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl lg:text-5xl font-black text-foreground tracking-tight">Ekspektasi pada Orang Tua</h2>
            <p className="text-lg text-muted-foreground font-medium">Kami bukan jasa penitipan anak. Pendidikan terbaik lahir dari kerja sama yang setara antara sekolah dan keluarga.</p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6">
            {expectations.map((e, i) => (
              <motion.div
                key={e.title}
                className="p-8 bg-secondary rounded-[2rem] border border-border"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <h4 className="text-xl font-black mb-3 text-foreground">{e.title}</h4>
                <p className="text-muted-foreground font-medium leading-relaxed">{e.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 container mx-auto px-6">
        <motion.div
          className="bg-primary rounded-[3rem] p-10 lg:p-16 text-primary-foreground text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-5xl font-black tracking-tight mb-6">Sudah Yakin SCI Cocok untuk Keluarga Anda?</h2>
          <p className="text-lg font-medium opacity-90 max-w-2xl mx-auto mb-10">Kami menyambut keluarga yang siap berjalan bersama dalam mendidik generasi Qur'ani.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/daftar" className="px-10 py-5 bg-accent text-accent-foreground font-black rounded-2xl hover:-translate-y-1 transition-all shadow-xl flex items-center gap-2">
              Daftar Sekarang <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/kontak" className="px-10 py-5 bg-primary-foreground/10 border-2 border-primary-foreground/30 text-primary-foreground font-black rounded-2xl hover:bg-primary-foreground/20 transition-all">
              Konsultasi Dulu
            </Link>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
};

export default Filosofi;
