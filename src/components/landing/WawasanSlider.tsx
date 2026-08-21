import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useCallback } from "react";
import { Link } from "react-router-dom";
import blogParenting from "@/assets/hypnotheraphy.webp";
import blogAiTahfidz from "@/assets/ma-ai.webp";
import blogAkademik from "@/assets/kelas-aman.webp";
import blogLeadership from "@/assets/public-speaking.webp";
import blogEntrepreneurship from "@/assets/project-tech.webp";

const posts = [
  { title: "Mendidik Anak dengan HypnoParenting", cat: "Parenting", date: "1 Mar 2026", summary: "Metode mendidik anak menggunakan teknik sugesti positif untuk membentuk karakter dan perilaku baik tanpa paksaan.", image: blogParenting },
  { title: "Teknologi AI dalam kegiatan sehari hari", cat: "Inovasi", date: "25 Feb 2026", summary: "Eksplorasi pemanfaatan kecerdasan buatan (AI) untuk meningkatkan produktivitas dan mempermudah berbagai aktivitas harian.", image: blogAiTahfidz },
  { title: "Kelas yang aman dan menyenangkan", cat: "Akademik", date: "20 Feb 2026", summary: "Strategi menciptakan lingkungan belajar yang kondusif, inklusif, dan interaktif agar siswa merasa nyaman di sekolah.", image: blogAkademik },
  { title: "Public Speaking untuk Remaja", cat: "Leadership", date: "15 Feb 2026", summary: "Membangun kepercayaan diri berbicara di depan umum dengan teknik retorika modern.", image: blogLeadership },
  { title: "Project berbasis teknologi", cat: "Inovasi", date: "10 Feb 2026", summary: "Panduan menyusun proyek inovatif berbasis teknologi digital yang mampu menjawab kebutuhan industri saat ini.", image: blogEntrepreneurship },
];

const WawasanSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev < posts.length - 1 ? prev + 1 : 0));
  }, []);

  const prev = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : posts.length - 1));
  }, []);

  return (
    <section className="py-32 bg-sci-slate-dark overflow-hidden relative" aria-labelledby="wawasan-heading">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6 relative z-10 text-center md:text-left">
          <div>
            <h2 id="wawasan-heading" className="text-4xl lg:text-5xl font-black tracking-tight mb-2 text-primary-foreground">Wawasan SCI</h2>
            <p className="text-primary-foreground/50 font-medium">Inspirasi dan kabar terbaru dari lingkungan sekolah.</p>
          </div>
          <Link to="/berita" className="hidden md:block px-6 py-3 bg-primary rounded-2xl font-bold hover:opacity-90 transition-all text-sm tracking-widest uppercase text-primary-foreground">
            Buka Blog
          </Link>
        </div>

        <div className="relative px-12 md:px-16 flex items-center" role="region" aria-label="Slider artikel wawasan">
          <button
            onClick={prev}
            aria-label="Artikel sebelumnya"
            className="absolute left-0 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 flex items-center justify-center hover:bg-primary transition-all text-primary-foreground shadow-2xl backdrop-blur-md"
          >
            <ChevronLeft className="w-8 h-8" aria-hidden="true" />
          </button>

          <div className="overflow-hidden flex-1" aria-live="polite">
            <div
              className="flex gap-8 transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * (100 / 3)}%)` }}
            >
              {posts.map((post, i) => (
                <article
                  key={i}
                  className="flex-shrink-0 w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.333rem)] group cursor-pointer relative rounded-5xl overflow-hidden h-[450px]"
                >
                  <img src={post.image} alt={post.title} className="absolute inset-0 w-full h-full object-cover" width={600} height={450} loading="lazy" decoding="async" />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/60 to-transparent" />
                  <div className="absolute inset-0 p-8 flex flex-col justify-end space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 bg-primary text-primary-foreground text-[9px] font-black uppercase tracking-widest rounded-lg">
                        {post.cat}
                      </span>
                      <span className="text-primary-foreground/50 text-xs font-bold flex items-center gap-1">
                        <time dateTime="2026-03-01">{post.date}</time>
                      </span>
                    </div>
                    <h3 className="text-2xl font-black leading-tight text-primary-foreground group-hover:text-sci-yellow transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-primary-foreground/70 text-sm font-medium line-clamp-3 leading-relaxed border-l-2 border-primary pl-4">
                      {post.summary}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <button
            onClick={next}
            aria-label="Artikel berikutnya"
            className="absolute right-0 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 flex items-center justify-center hover:bg-primary transition-all text-primary-foreground shadow-2xl backdrop-blur-md"
          >
            <ChevronRight className="w-8 h-8" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default WawasanSlider;
