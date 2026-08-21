import { BookOpen, Users, GraduationCap, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const levels = [
  {
    icon: BookOpen,
    code: "MI SCI",
    title: "Fondasi Adab & Al-Qur'an",
    desc: "Peletakan fondasi Adab, literasi bahasa dan kecintaan pada Al-Quran",
    badges: [{ label: "Full Day", variant: "default" as const }],
    href: "/mi",
  },
  {
    icon: Users,
    code: "MTs SCI",
    title: "SEL & Project Based Learning",
    desc: "Project Based Learning, Sekolah Adiwiyata, dan Social Emotional Learning untuk mental tangguh",
    badges: [
      { label: "Full Day", variant: "default" as const },
      { label: "Boarding", variant: "primary" as const },
    ],
    href: "/mts",
  },
  {
    icon: GraduationCap,
    code: "MA SCI",
    title: "Digital Savvy",
    desc: "Portofolio teknologi terapan, integrasi AI, dan persiapan masuk PTN favorit",
    badges: [
      { label: "Full Day", variant: "default" as const },
      { label: "Boarding", variant: "primary" as const },
    ],
    href: "/ma",
  },
];

const JenjangSection = () => {
  return (
    <section className="py-32 bg-secondary border-y border-border text-center" aria-labelledby="jenjang-heading">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-20 space-y-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 id="jenjang-heading" className="text-4xl lg:text-6xl font-black text-foreground tracking-tight">Jenjang Pendidikan</h2>
          <p className="text-lg text-muted-foreground font-medium leading-relaxed text-balance">
            Membangun karakter dan kompetensi secara bertahap dalam satu ekosistem pendidikan yang terintegrasi.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8 text-left">
          {levels.map((level, i) => (
            <motion.article
              key={level.code}
              className="group bg-background rounded-5xl p-10 border border-border hover:-translate-y-1 hover:scale-[1.02] transition-all duration-400 relative flex flex-col h-full shadow-sm"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8 border border-sci-emerald-light bg-sci-emerald-light text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all" aria-hidden="true">
                <level.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xs font-black uppercase tracking-[0.2em] mb-2 text-primary">{level.code}</h3>
              <h4 className="text-3xl font-black text-foreground mb-4 tracking-tight">{level.title}</h4>
              <p className="text-muted-foreground font-medium leading-relaxed mb-10 text-sm">{level.desc}</p>
              <div className="mt-auto pt-6 border-t border-border flex items-center justify-between">
                <div className="flex gap-2">
                  {level.badges.map((badge) => (
                    <span
                      key={badge.label}
                      className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                        badge.variant === "primary"
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "bg-secondary text-muted-foreground border border-border"
                      }`}
                    >
                      {badge.label}
                    </span>
                  ))}
                </div>
                <Link
                  to={level.href}
                  className="text-primary font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all"
                  aria-label={`Lihat program ${level.code}`}
                >
                  Lihat <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JenjangSection;
