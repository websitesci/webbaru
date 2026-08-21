import { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, ChevronLeft, ChevronRight, ArrowRight, Mail, Calendar, Instagram, Youtube, Music2, Linkedin, Loader2 } from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { supabase } from "@/integrations/supabase/client";

const categories = [
  { key: "all", label: "Semua" },
  { key: "lingkungan", label: "Lingkungan" },
  { key: "pendidikan", label: "Pendidikan" },
  { key: "karya-santri", label: "Karya Santri" },
  { key: "prestasi", label: "Prestasi" },
  { key: "newsletter", label: "Newsletter" },
  { key: "spiritualitas", label: "Spiritualitas" },
];

type Post = {
  id: string;
  slug: string;
  title: string;
  summary: string | null;
  featured_image: string | null;
  image_alt_text: string | null;
  categories: string[] | null;
  tags: string[] | null;
  published_at: string | null;
  created_at: string;
};

const Blog = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const perPage = 6;

  useEffect(() => {
    const fetchPosts = async () => {
      const { data } = await supabase
        .from("blog_posts")
        .select("id, slug, title, summary, featured_image, image_alt_text, categories, tags, published_at, created_at")
        .eq("status", "published")
        .order("sort_order", { ascending: true })
        .order("published_at", { ascending: false });
      if (data) setPosts(data);
      setLoading(false);
    };
    fetchPosts();
  }, []);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory = activeFilter === "all" || (post.categories || []).includes(activeFilter);
      const matchesSearch = searchQuery === "" || post.title.toLowerCase().includes(searchQuery.toLowerCase()) || (post.summary || "").toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeFilter, searchQuery, posts]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / perPage));
  const paginatedPosts = filteredPosts.slice((page - 1) * perPage, page * perPage);
  const featuredPost = posts[0];

  const handleFilterChange = (key: string) => {
    setActiveFilter(key);
    setPage(1);
  };

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "";
    return new Date(dateStr).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  };

  return (
    <div className="overflow-x-hidden bg-secondary">
      <Navbar />

      {/* Hero */}
      <header className="bg-primary text-primary-foreground pt-28 pb-24 relative overflow-hidden text-center">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        </div>
        <div className="container mx-auto px-6 relative z-10 max-w-4xl">
          <h1 className="text-4xl lg:text-6xl font-black mb-6 tracking-tight">
            Wawasan & <span className="text-accent">Inspirasi SCI</span>
          </h1>
          <p className="text-xl text-primary-foreground/70 font-medium mb-12">
            Edukasi lingkungan islami, inovasi teknologi, prestasi santri, dan update berkala dalam satu wadah.
          </p>
          <div className="bg-background rounded-3xl p-2 flex items-center shadow-2xl max-w-2xl mx-auto transition-all">
            <div className="px-4 text-muted-foreground">
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setPage(1); }}
              placeholder="Cari topik, karya, atau prestasi..."
              className="flex-1 py-4 text-foreground font-medium outline-none placeholder:text-muted-foreground bg-transparent"
            />
            <button className="hidden sm:block px-8 py-4 bg-primary text-primary-foreground font-black rounded-2xl hover:opacity-90 transition-all">
              Cari
            </button>
          </div>
        </div>
      </header>

      {/* Featured Post */}
      {featuredPost && (
        <section className="container mx-auto px-6 -mt-16 relative z-20">
          <div className="bg-background rounded-[3rem] shadow-2xl overflow-hidden border border-border flex flex-col lg:flex-row">
            <div className="lg:w-1/2 h-[300px] lg:h-[400px]">
              {featuredPost.featured_image ? (
                <img src={featuredPost.featured_image} alt={featuredPost.image_alt_text || featuredPost.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground">No Image</div>
              )}
            </div>
            <div className="lg:w-1/2 p-10 lg:p-16 flex flex-col justify-center text-left">
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest rounded-full">Topik Utama</span>
                {(featuredPost.categories || []).slice(0, 2).map((cat) => (
                  <span key={cat} className="px-3 py-1 bg-indigo-50 text-indigo-700 text-[10px] font-black uppercase tracking-widest rounded-full">{cat}</span>
                ))}
              </div>
              <h2 className="text-3xl lg:text-4xl font-black mb-6 leading-tight text-foreground">
                {featuredPost.title}
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                {featuredPost.summary}
              </p>
              <div className="flex items-center justify-between mt-auto pt-8 border-t border-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary border border-border" />
                  <span className="font-bold text-sm text-foreground">Tim Akademik SCI</span>
                </div>
                <Link to={`/berita/${featuredPost.slug}`} className="text-primary font-black flex items-center gap-2 group">
                  Baca Selengkapnya <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-all" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Category Filters */}
      <section className="pt-20 pb-8 container mx-auto px-6">
        <h4 className="text-xs font-black text-muted-foreground uppercase tracking-[0.3em] mb-4">Filter Berdasarkan Topik</h4>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => handleFilterChange(cat.key)}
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
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-6 pb-32">
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-2/3">
            {loading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <AnimatePresence mode="popLayout">
                    {paginatedPosts.map((post, i) => (
                      <motion.div
                        key={post.id}
                        layout
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.4, delay: i * 0.05 }}
                      >
                        <Link to={`/berita/${post.slug}`} className="block bg-background rounded-[2.5rem] overflow-hidden border border-border group cursor-pointer hover:-translate-y-1.5 hover:shadow-xl transition-all duration-400">
                          <div className="h-60 overflow-hidden">
                            {post.featured_image ? (
                              <img src={post.featured_image} alt={post.image_alt_text || post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            ) : (
                              <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground">No Image</div>
                            )}
                          </div>
                          <div className="p-8 text-left">
                            <div className="flex flex-wrap gap-2 mb-4">
                              {(post.categories || []).map((cat) => (
                                <span key={cat} className="text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-md bg-primary/10 text-primary">
                                  {cat}
                                </span>
                              ))}
                            </div>
                            <h3 className="text-xl font-black mb-4 line-clamp-2 group-hover:text-primary transition-colors text-foreground">
                              {post.title}
                            </h3>
                            <p className="text-muted-foreground text-sm mb-8 leading-relaxed line-clamp-3">
                              {post.summary}
                            </p>
                            <div className="flex items-center justify-between text-xs font-bold text-muted-foreground">
                              <span>{formatDate(post.published_at || post.created_at)}</span>
                            </div>
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                {filteredPosts.length === 0 && (
                  <div className="text-center py-20 text-muted-foreground">
                    <p className="text-lg font-bold">Tidak ada artikel ditemukan.</p>
                  </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-16 flex justify-center items-center gap-3">
                    <button
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="w-12 h-12 rounded-xl border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all text-foreground disabled:opacity-50"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                      <button
                        key={p}
                        onClick={() => setPage(p)}
                        className={`w-12 h-12 rounded-xl font-black ${
                          page === p
                            ? "bg-primary text-primary-foreground"
                            : "border border-border hover:bg-secondary text-foreground"
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                    <button
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      disabled={page === totalPages}
                      className="w-12 h-12 rounded-xl border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all text-foreground disabled:opacity-50"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:w-1/3">
            <div className="sticky top-28 space-y-8">
              <div className="bg-background p-8 rounded-[2.5rem] border border-border shadow-sm">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="font-black text-foreground text-sm">Arsip Wawasan</h5>
                    <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest leading-none mt-1">Cari berdasarkan waktu</p>
                  </div>
                </div>
                <div className="mt-8 pt-8 border-t border-border flex items-center justify-between">
                  <span className="text-xs font-bold text-muted-foreground">Total Artikel:</span>
                  <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-black rounded-lg">{posts.length}</span>
                </div>
              </div>

              <div className="bg-primary p-8 rounded-[2.5rem] text-primary-foreground relative overflow-hidden shadow-xl">
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-primary-foreground/10 rounded-full blur-3xl" />
                <div className="relative z-10 space-y-4">
                  <h5 className="text-xl font-black leading-tight">Ikuti Update SCI</h5>
                  <p className="text-primary-foreground/70 text-sm font-medium">Dapatkan buletin eksklusif lingkungan & inovasi langsung ke email Anda.</p>
                  <div className="space-y-3">
                    <input
                      type="email"
                      placeholder="Alamat Email"
                      className="w-full px-5 py-3 rounded-xl bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 outline-none focus:bg-primary-foreground/20 transition-all text-sm"
                    />
                    <button className="w-full py-3 bg-accent text-accent-foreground font-black rounded-xl hover:opacity-90 transition-all text-xs uppercase tracking-widest shadow-lg">
                      Berlangganan
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-background p-8 rounded-[2.5rem] border border-border shadow-sm">
                <h5 className="font-black text-foreground text-sm mb-6">Media Sosial Kami</h5>
                <div className="flex justify-between gap-2">
                  {[Instagram, Youtube, Music2, Linkedin].map((Icon, i) => (
                    <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all">
                      <Icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
