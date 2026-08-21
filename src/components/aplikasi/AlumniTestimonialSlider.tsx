import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

import alumni1 from "@/assets/alumni-1.jpg";
import alumni2 from "@/assets/alumni-2.jpg";
import alumni3 from "@/assets/alumni-3.jpg";
import logoUi from "@/assets/logo-ui.png";
import logoItb from "@/assets/logo-itb.png";
import logoUnpad from "@/assets/logo-unpad.png";

const testimonials = [
  {
    id: 1,
    photo: alumni1,
    name: "Ahmad Fauzan",
    major: "Teknik Informatika",
    university: "Universitas Indonesia",
    logo: logoUi,
    rating: 5,
    text: "Ekosistem teknologi di SCI membentuk saya menjadi problem solver. Pengalaman membangun aplikasi sekolah langsung jadi portofolio saat seleksi masuk kampus 🚀",
  },
  {
    id: 2,
    photo: alumni2,
    name: "Aisyah Putri R.",
    major: "Sains & Teknologi",
    university: "Institut Teknologi Bandung",
    logo: logoItb,
    rating: 5,
    text: "Belajar di SCI bukan hanya soal akademik, tapi juga membangun karakter Islami yang kuat. Alhamdulillah diterima di kampus impian dengan bekal yang lengkap ✨",
  },
  {
    id: 3,
    photo: alumni3,
    name: "Ridwan Hakim",
    major: "Kedokteran",
    university: "Universitas Padjadjaran",
    logo: logoUnpad,
    rating: 5,
    text: "Program tahfidz dan STEM di SCI membuat saya terbiasa disiplin dan berpikir kritis. Dua hal itu yang mengantar saya lolos seleksi FK UNPAD 🎓",
  },
];

const AlumniTestimonialSlider = () => {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const t = testimonials[current];

  return (
    <div className="bg-background rounded-[2.5rem] shadow-xl border border-border overflow-hidden w-full max-w-sm mx-auto">
      {/* Photo */}
      <div className="relative h-64 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={t.id}
            src={t.photo}
            alt={t.name}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="w-full h-full object-cover object-top"
          />
        </AnimatePresence>
        {/* Nav arrows */}
        <button
          onClick={prev}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-background/80 backdrop-blur rounded-full flex items-center justify-center text-foreground hover:bg-background transition-colors"
          aria-label="Previous"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={next}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-background/80 backdrop-blur rounded-full flex items-center justify-center text-foreground hover:bg-background transition-colors"
          aria-label="Next"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Content */}
      <div className="p-6 text-center space-y-4">
        {/* Stars */}
        <div className="flex justify-center gap-1">
          {Array.from({ length: t.rating }).map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-accent text-accent" />
          ))}
        </div>

        {/* Testimonial text */}
        <AnimatePresence mode="wait">
          <motion.p
            key={t.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="text-foreground font-medium text-sm leading-relaxed"
          >
            {t.text}
          </motion.p>
        </AnimatePresence>

        {/* Name & Major */}
        <div>
          <p className="font-black text-foreground text-base">{t.name}</p>
          <p className="text-muted-foreground text-xs">{t.major}</p>
        </div>

        {/* University Logo */}
        <div className="flex justify-center pt-1">
          <img
            src={t.logo}
            alt={t.university}
            className="h-20 object-contain opacity-70"
          />
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 pt-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2 h-2 rounded-full transition-all ${
                i === current ? "bg-primary w-6" : "bg-muted-foreground/30"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AlumniTestimonialSlider;
