import { Quote } from "lucide-react";
import { motion } from "framer-motion";
import testimoniSarah from "@/assets/asep-ortu-kl9.png";
import testimoniAhmad from "@/assets/rina-ortu-kls8.png";
import testimoniRidwan from "@/assets/WhatsApp-Image-2024-09-18-at-07.29.57.jpeg";

const testimonials = [
  {
    name: "ASEP SAEPUDIN",
    role: "Orang Tua Siswa MA",
    level: "Pembiasaan",
    content: "Anak saya dibiasakan di SCI untuk melakukan sholat wajib berjamaah di masjid, kemudian salat sunah, menghafal Al-Qur'an, patuh dan hormat kepada orang tua/guru, dia pun aktif bersosialisasi dalam berbagai kegiatan di sekolah, sehingga terlihat kemandiriannya terus berkembang.",
    badgeBg: "bg-destructive/10",
    badgeText: "text-destructive",
    image: testimoniSarah,
  },
  {
    name: "RINA NURJANAH",
    role: "Orang Tua Siswa MTs",
    level: "Akhlak",
    content: "Di SCI Anak saya dididik agar memiliki akhlak yang baik, dimana mereka dibiasakan salat tepat waktu dan berjamaah, dan adab sopan santun begitu diutamakan. Saya selaku orang tua mengucapkan banyak banyak terima kasih kepada para guru-guru, ustadz dan ustadzah atas semua bimbingan kepada anak saya selama ini 🙏🏻",
    badgeBg: "bg-accent/20",
    badgeText: "text-accent-foreground",
    image: testimoniAhmad,
  },
  {
    name: "Rika Sulastri & Rudi Wibowo",
    role: "Orang Tua Siswa MTs & MA",
    level: "Perkembangan",
    content: "Alhamdulillah saya gak salah pilih menyekolahkan Anak-anak di MTS dan MA IT SCI boarding school selama 3 tahun, banyak perkembangan pembiasaan yang sangat bermanfaat sampai detik ini dari kemandirian, kecerdasan, tanggung jawab, berprestasi, sopan terhadap orangtua dan sesama, puasa sunnah, tadarus Al-qur'an tahajud, duha selalu dijaga hingga detik ini sama anak-anak. Ini oleh-oleh yang sangat berharga dari SCI untuk anak kami.",
    badgeBg: "bg-sci-emerald-light",
    badgeText: "text-primary",
    image: testimoniRidwan,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-32 bg-background text-left" aria-labelledby="testimoni-heading">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-20 space-y-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 id="testimoni-heading" className="text-4xl lg:text-6xl font-black text-foreground tracking-tight">Kisah Sukses Keluarga SCI</h2>
          <p className="text-lg text-muted-foreground font-medium">Banyak orang tua telah membuktikan kualitas pendidikan kami di setiap jenjang.</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.article
              key={t.name}
              className="p-10 bg-secondary rounded-[3.5rem] border border-border relative hover:-translate-y-1 hover:scale-[1.02] transition-all flex flex-col h-full shadow-sm group text-left"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <div className={`absolute top-8 right-10 px-4 py-1.5 rounded-full ${t.badgeBg} ${t.badgeText} text-[10px] font-black uppercase tracking-widest`}>
                {t.level}
              </div>
              <Quote className="text-primary/10 mb-8 w-14 h-14" strokeWidth={3} aria-hidden="true" />
              <blockquote className="text-foreground/80 font-medium text-lg leading-relaxed italic mb-12 flex-grow">
                "{t.content}"
              </blockquote>
              <div className="pt-8 border-t border-border mt-auto flex items-center gap-5">
                <div className="w-16 h-16 rounded-3xl bg-background border-2 border-border overflow-hidden shadow-inner group-hover:border-primary/30 transition-colors">
                  <img src={t.image} alt={`Foto ${t.name}`} className="w-full h-full object-cover" width={64} height={64} loading="lazy" decoding="async" />
                </div>
                <div>
                  <h3 className="font-black text-foreground leading-tight text-lg">{t.name}</h3>
                  <p className="text-muted-foreground text-xs font-bold uppercase tracking-widest mt-1">{t.role}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
