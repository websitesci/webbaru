import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import innovationImage from "@/assets/smartlab.webp";
import masjidImage from "@/assets/masjid.webp";
import olahragaImage from "@/assets/gor.webp";
import kantinImage from "@/assets/kantin.webp";

const FasilitasSection = () => {
  return (
    <section className="py-32 bg-secondary text-left" aria-labelledby="fasilitas-heading">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
            className="max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}>
            
            <h2 id="fasilitas-heading" className="text-4xl lg:text-5xl font-black text-foreground mb-6 tracking-tight">Fasilitas Lengkap</h2>
            <p className="text-lg text-muted-foreground font-medium">Infrastruktur yang dirancang untuk kenyamanan dan eksplorasi santri.</p>
          </motion.div>
          <Link to="/galeri" className="text-primary font-black flex items-center gap-2 hover:gap-4 transition-all group">
            Galeri Fasilitas <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:auto-rows-[280px]">
          <motion.div
            className="md:col-span-2 md:row-span-2 rounded-6xl relative overflow-hidden group border border-border shadow-lg hover:-translate-y-1 hover:scale-[1.01] transition-all"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}>
            
            <img src={innovationImage} alt="Innovation Hub SCI" className="w-full h-full object-cover" width={1024} height={1024} loading="lazy" decoding="async" />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 to-transparent" />
            <div className="absolute bottom-10 left-10 text-primary-foreground">
              <h3 className="text-3xl font-black tracking-tight">Smart Lab</h3>
              <p className="text-sci-emerald-light font-bold uppercase text-xs tracking-widest">LABORATORIUM DIGITALISASI & ENTREPRENEURSHIP</p>
            </div>
          </motion.div>
          <motion.div
            className="md:col-span-2 rounded-6xl relative overflow-hidden hover:-translate-y-1 transition-all group"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}>
            
            <img src={masjidImage} alt="Mesjid SCI" className="w-full h-full object-cover" width={800} height={600} loading="lazy" decoding="async" />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
            <div className="absolute bottom-8 left-8 text-primary-foreground">
              <h3 className="text-2xl font-black tracking-tight">Masjid</h3>
            </div>
          </motion.div>
          <motion.div
            className="rounded-6xl relative overflow-hidden hover:-translate-y-1 transition-all group"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}>
            
            <img src={olahragaImage} alt="Area Olahraga SCI" className="w-full h-full object-cover" width={800} height={600} loading="lazy" decoding="async" />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
            <div className="absolute bottom-6 left-6 text-primary-foreground">
              <h3 className="text-lg font-black tracking-tight">Gedung Olahraga</h3>
            </div>
          </motion.div>
          <motion.div
            className="rounded-6xl relative overflow-hidden hover:-translate-y-1 transition-all group"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}>
            
            <img src={kantinImage} alt="Kantin Sehat SCI" className="w-full h-full object-cover" width={800} height={600} loading="lazy" decoding="async" />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
            <div className="absolute bottom-6 left-6 text-primary-foreground">
              <h3 className="text-lg font-black tracking-tight">Kantin Sehat</h3>
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

};

export default FasilitasSection;
