import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="py-24 container mx-auto px-6 text-center" aria-labelledby="cta-heading">
      <motion.div
        className="bg-primary rounded-[4rem] p-10 lg:p-24 text-primary-foreground space-y-12 relative overflow-hidden shadow-2xl"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="relative z-10 space-y-6">
          <div className="inline-block px-6 py-2 bg-sci-yellow text-accent-foreground rounded-full text-xs font-black uppercase tracking-widest shadow-lg">
            Pendaftaran TA 2026/2027 Dibuka
          </div>
          <h2 id="cta-heading" className="text-4xl lg:text-7xl font-black tracking-tight leading-tight text-center text-balance">
            Daftarkan Putra-Putri Anda Sekarang
          </h2>
          <p className="text-xl text-primary-foreground/80 font-medium max-w-3xl mx-auto leading-relaxed text-balance">
            Membentuk generasi Qur'ani yang berilmu, berakhlak mulia, dan berprestasi. Program MI, MTs, MA dengan metode Tahfidz dan Digitalisasi Pesantren Modern Bandung.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 pt-8">
            <a
              href="https://wa.me/628112332316"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto px-12 py-6 bg-primary-foreground text-primary font-black rounded-[2rem] hover:-translate-y-1 hover:scale-[1.02] transition-all shadow-xl uppercase tracking-widest text-sm flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" /> Hubungi Admin
            </a>
            <Link
              to="/profile"
              className="w-full md:w-auto px-12 py-6 bg-primary-foreground/10 border-2 border-primary-foreground/30 text-primary-foreground font-black rounded-[2rem] hover:bg-primary-foreground/20 transition-all uppercase tracking-widest text-sm shadow-inner"
            >
              LIHAT SEKOLAH
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default CTASection;
