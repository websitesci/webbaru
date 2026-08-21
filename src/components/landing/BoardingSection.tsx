import { BookOpen, Mic, Heart, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import boardingImage from "@/assets/boardinglifesci.webp";

const features = [
  { icon: BookOpen, title: "Tahfidz Mutqin", desc: "Metode setoran harian dan murojaah terukur", color: "text-primary" },
  { icon: Mic, title: "Public Speaking", desc: "Retorika Bilingual (English & Arabic)", color: "text-primary" },
  { icon: Heart, title: "Ibadah", desc: "Pembiasaan ibadah wajib dan sunnah dalam keseharian", color: "text-primary" },
  { icon: ShieldCheck, title: "Adab & Karakter", desc: "Etika bergaul islami dan membangun kemandirian diri", color: "text-primary" },
];

const BoardingSection = () => {
  return (
    <section className="py-24 bg-background text-left" aria-labelledby="boarding-heading">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            className="space-y-12"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="space-y-6">
              <h2 id="boarding-heading" className="text-5xl lg:text-6xl font-black text-foreground leading-tight tracking-tight">
                Boarding School yang <br />
                <span className="relative inline-block text-primary">
                  Mendidik
                  <div className="absolute -bottom-2 left-0 w-full h-1.5 bg-sci-yellow rounded-full" aria-hidden="true" />
                </span>
              </h2>
              <p className="text-lg text-muted-foreground font-medium leading-relaxed max-w-md">
                Pesantren adalah laboratorium pembentukan karakter muslim modern dengan lingkungan yang terjaga
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  className="bg-secondary p-8 rounded-[2rem] space-y-4 border border-border hover:-translate-y-1 hover:scale-[1.02] transition-all shadow-sm"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className={f.color}>
                    <f.icon className="w-8 h-8" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-black text-foreground tracking-tight">{f.title}</h3>
                  <p className="text-muted-foreground text-sm font-medium">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="rounded-[4rem] overflow-hidden aspect-square lg:aspect-[4/5] shadow-2xl relative">
              <img
                src={boardingImage}
                alt="Kehidupan boarding school SCI Bandung"
                className="w-full h-full object-cover"
                width={1024}
                height={1024}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
              <div className="absolute bottom-10 left-10 z-10 space-y-1">
                <h3 className="text-primary-foreground text-3xl font-black tracking-tight">#LifeAtBoarding</h3>
                <p className="text-sci-emerald-light text-xs font-black uppercase tracking-[0.2em]">Rumah Kedua bagi Calon Pemimpin</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BoardingSection;
