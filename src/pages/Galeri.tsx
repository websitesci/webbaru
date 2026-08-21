import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layout, X, ImageOff, PlusCircle, MessageCircle, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { LazyImage } from "@/components/ui/lazy-image";
import { supabase } from "@/integrations/supabase/client";


type GalleryItem = {
  id: string;
  category: string;
  tag: string | null;
  title: string;
  description: string | null;
  image_url: string;
  image_alt_text: string | null;
};

const filterCategories = [
  { key: "all", label: "Semua" },
  { key: "kelas", label: "Ruang Kelas" },
  { key: "lab", label: "Lab Komputer, IPA, Seni" },
  { key: "science", label: "Perpustakaan" },
  { key: "seni", label: "Ruang Terbuka Hijau" },
  { key: "aula", label: "Aula" },
  { key: "mesjid", label: "Masjid Jami'" },
  { key: "asrama", label: "Asrama" },
  { key: "olahraga", label: "Olahraga" },
];

const categoryColors: Record<string, { overlayFrom: string; tagColor: string }> = {
  science: { overlayFrom: "from-emerald-950", tagColor: "text-accent" },
  seni: { overlayFrom: "from-purple-950", tagColor: "text-primary-foreground" },
  aula: { overlayFrom: "from-blue-950", tagColor: "text-accent" },
  lab: { overlayFrom: "from-emerald-950", tagColor: "text-accent" },
  kelas: { overlayFrom: "from-blue-950", tagColor: "text-primary-foreground" },
  mesjid: { overlayFrom: "from-amber-950", tagColor: "text-accent" },
  asrama: { overlayFrom: "from-foreground", tagColor: "text-[hsl(var(--sci-emerald))]" },
  olahraga: { overlayFrom: "from-orange-950", tagColor: "text-accent" },
};

const defaultColors = { overlayFrom: "from-foreground", tagColor: "text-accent" };

const Galeri = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(6);
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGallery = async () => {
      const { data } = await supabase
        .from("gallery_images")
        .select("id, category, tag, title, description, image_url, image_alt_text")
        .eq("is_active", true)
        .order("sort_order");
      if (data) setGalleryItems(data);
      setLoading(false);
    };
    fetchGallery();
  }, []);

  const filtered = useMemo(() => {
    return activeFilter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);
  }, [activeFilter, galleryItems]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = filtered.length > visibleCount;

  const handleFilter = (key: string) => {
    setActiveFilter(key);
    setVisibleCount(6);
  };

  const getColors = (category: string) => categoryColors[category] || defaultColors;

  return (
    <div className="overflow-x-hidden bg-secondary text-foreground">
      <Navbar />

      {/* Hero */}
      <header className="bg-primary text-primary-foreground pt-32 pb-32 relative overflow-hidden text-center">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        </div>
        <div className="container mx-auto px-6 relative z-10 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-foreground/10 border border-primary-foreground/20 rounded-full text-[hsl(var(--sci-emerald-light))] text-[10px] font-black uppercase tracking-widest mb-6">
            <Layout className="w-3 h-3" /> Infrastruktur Berstandar Global
          </div>
          <h1 className="text-5xl lg:text-7xl font-black mb-6 tracking-tight">
            Eksplorasi <span className="text-accent">Fasilitas</span> SCI
          </h1>
          <p className="text-xl text-primary-foreground/80 font-medium leading-relaxed">
            Kami menyediakan lingkungan belajar terbaik dengan berbagai fasilitas unggulan untuk menunjang tumbuh kembang santri secara menyeluruh.
          </p>
        </div>
      </header>

      {/* Filter Bar */}
      <section className="container mx-auto px-6 -mt-12 relative z-20">
        <div className="bg-background p-4 rounded-[2.5rem] shadow-xl border border-border flex justify-center">
          <div className="flex flex-wrap justify-center gap-2">
            {filterCategories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => handleFilter(cat.key)}
                className={`px-4 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${
                  activeFilter === cat.key
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-secondary text-muted-foreground hover:bg-primary/10 hover:text-primary"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <main className="container mx-auto px-6 py-24">
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {visible.length > 0 ? (
              <motion.div
                key={activeFilter}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {visible.map((item, i) => {
                  const colors = getColors(item.category);
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, scale: 0.9, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ delay: i * 0.08, duration: 0.5 }}
                      className="group cursor-pointer"
                      onClick={() => setLightbox(item)}
                    >
                      <div className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden border-4 border-background shadow-lg">
                        <LazyImage
                          src={item.image_url}
                          alt={item.image_alt_text || item.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          placeholderClassName="rounded-[2rem]"
                        />
                        <div className={`absolute inset-0 bg-gradient-to-t ${colors.overlayFrom} via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-8 flex flex-col justify-end`}>
                          <span className={`${colors.tagColor} font-black text-[10px] uppercase tracking-widest mb-2`}>
                            {item.tag}
                          </span>
                          <h3 className="text-primary-foreground text-2xl font-black leading-tight">
                            {item.title}
                          </h3>
                          <p className="text-primary-foreground/70 text-xs mt-2">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-32 text-center space-y-4"
              >
                <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto text-muted-foreground">
                  <ImageOff className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-black">Belum ada foto di kategori ini</h4>
                <p className="text-muted-foreground">Kami akan segera memperbarui dokumentasi fasilitas ini.</p>
              </motion.div>
            )}
          </AnimatePresence>
        )}

        {hasMore && (
          <div className="mt-20 flex justify-center">
            <button
              onClick={() => setVisibleCount((prev) => prev + 6)}
              className="px-12 py-5 bg-background border-2 border-primary text-primary font-black rounded-2xl hover:bg-primary hover:text-primary-foreground transition-all shadow-lg flex items-center gap-3 uppercase tracking-widest text-xs"
            >
              Lihat Fasilitas Lainnya <PlusCircle className="w-5 h-5" />
            </button>
          </div>
        )}
      </main>

      {/* CTA */}
      <section className="py-24 container mx-auto px-6">
        <div className="bg-primary/90 rounded-[4rem] p-10 lg:p-20 text-primary-foreground relative overflow-hidden shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="lg:w-3/5 space-y-6">
            <div className="inline-block px-6 py-2 bg-accent text-accent-foreground rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
              Kuota Pendaftaran TA 2026/2027
            </div>
            <h2 className="text-4xl lg:text-6xl font-black tracking-tight leading-tight">
              Kenyamanan Belajar yang Menginspirasi
            </h2>
            <p className="text-xl text-primary-foreground/90 font-medium max-w-2xl leading-relaxed">
              Fasilitas kelas dunia kami sediakan untuk melahirkan generasi yang mahir teknologi dan kokoh secara spiritual.
            </p>
          </div>
          <div className="lg:w-2/5 flex flex-col gap-4 w-full">
            <Link
              to="/daftar"
              className="w-full px-12 py-6 bg-background text-primary font-black rounded-[2.5rem] hover:opacity-90 transition-all shadow-xl uppercase tracking-widest text-sm flex items-center justify-center gap-3"
            >
              <MessageCircle className="w-5 h-5" /> Konsultasi Admin
            </Link>
          </div>
        </div>
      </section>

      <Footer />

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-primary/95 backdrop-blur-sm z-[100] flex items-center justify-center p-5"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-10 right-10 text-primary-foreground hover:text-accent transition-colors"
            >
              <X className="w-10 h-10" />
            </button>
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className="max-w-5xl w-full flex flex-col items-center gap-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="rounded-[3rem] border border-primary-foreground/10 w-full aspect-video overflow-hidden">
                <LazyImage
                  src={lightbox.image_url}
                  alt={lightbox.image_alt_text || lightbox.title}
                  className="w-full h-full object-cover"
                  placeholderClassName="rounded-[2.5rem]"
                />
              </div>
              <div className="text-center space-y-2">
                <h4 className="text-3xl font-black text-primary-foreground">{lightbox.title}</h4>
                <p className="text-[hsl(var(--sci-emerald-light))] font-medium">{lightbox.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Galeri;
