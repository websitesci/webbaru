import { Sparkles, TrendingUp } from "lucide-react";

const HERO_IMAGE = "/images/Hero_MI-MTS-MA.webp";

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-primary pt-20 pb-16 overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div
            className="lg:w-1/2 space-y-8 text-center lg:text-left animate-[fadeInUp_0.7s_ease-out]">
            
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-sci-emerald/40 border border-sci-emerald/30 rounded-full text-sci-emerald-light text-sm font-bold uppercase tracking-widest">
              <Sparkles className="w-4 h-4 text-sci-yellow" /> WILUJENG SUMPING DI SCI
            </div>
            <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight text-primary-foreground">
              Mencetak Generasi <span className="text-sci-yellow">Qurani</span> & Ahli Teknologi
            </h1>
            <p className="text-xl text-primary-foreground/80 max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">Pendidikan Islam Terintegrasi di Bandung dengan kurikulum masa depan untuk jenjang MI, MTs, hingga MA.

            </p>
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <a
                href="https://wa.me/628112332316"
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-5 backdrop-blur-md border border-primary-foreground/30 font-bold rounded-2xl transition-all bg-accent text-[sidebar-accent-foreground] text-foreground">
                
                Daftar Sekarang
              </a>
            </div>
          </div>

          <div
            className="lg:w-1/2 relative w-full h-[500px] lg:h-[600px]">
            
            <div className="relative w-full h-full rounded-[4rem] overflow-hidden shadow-2xl border-2 border-primary-foreground/5">
              <img
                src={HERO_IMAGE}
                alt="Siswa SCI belajar dengan teknologi dan Al-Quran"
                className="w-full h-full object-cover"
                width={800}
                height={600}
                fetchPriority="high"
                decoding="async" />
              
              
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
              
              {/* Floating Tag */}
              <div className="absolute top-10 right-10 bg-background shadow-xl animate-elegant-float z-20 flex items-center justify-start gap-[10px] rounded-full py-[6px] px-[12px]">
                <div className="w-10 h-10 bg-sci-emerald-light rounded-xl flex items-center justify-center text-primary shadow-sm">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <span className="text-foreground font-black text-lg tracking-tight">#BerprestasiIslami</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default HeroSection;
