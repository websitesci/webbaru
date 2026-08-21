import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronRight, Facebook, Linkedin, MessageCircle, User, GraduationCap, Send, Mail, MessageSquare, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { supabase } from "@/integrations/supabase/client";

type BlogPost = {
  id: string;
  title: string;
  slug: string;
  content?: string | null;
  summary?: string | null;
  meta_description?: string | null;
  featured_image?: string | null;
  image_alt_text?: string | null;
  categories?: string[] | null;
  tags?: string[] | null;
  published_at?: string | null;
  created_at?: string;
};

const defaultComments = [
  { initials: "AR", name: "Ahmad Rifai", time: "2 Jam yang lalu", text: "Artikel yang sangat mencerahkan. Sebagai orang tua, saya sempat khawatir anak terlalu fokus ke gadget, tapi pendekatan 'The Blue Thread' ini benar-benar menjawab keresahan saya.", color: "bg-primary/10 text-primary" },
  { initials: "SN", name: "Siti Nurhaliza", time: "5 Jam yang lalu", text: "Menarik sekali pemanfaatan AI untuk akselerasi Tahfidz. Apakah ada demo aplikasinya untuk umum?", color: "bg-blue-100 text-blue-700" },
];

const BlogDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const [article, setArticle] = useState<BlogPost | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [comments, setComments] = useState(defaultComments);
  const [commentName, setCommentName] = useState("");
  const [commentEmail, setCommentEmail] = useState("");
  const [commentText, setCommentText] = useState("");

  useEffect(() => {
    const fetchArticle = async () => {
      setLoading(true);
      const { data } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("slug", slug)
        .eq("status", "published")
        .maybeSingle();
      setArticle(data);

      // Fetch related posts
      if (data) {
        const { data: related } = await supabase
          .from("blog_posts")
          .select("id, title, slug, categories, summary, featured_image")
          .eq("status", "published")
          .neq("id", data.id)
          .order("published_at", { ascending: false })
          .limit(3);
        if (related) setRelatedPosts(related);
      }
      setLoading(false);
    };
    if (slug) fetchArticle();
  }, [slug]);

  if (loading) {
    return (
      <div className="overflow-x-hidden bg-secondary">
        <Navbar />
        <div className="pt-32 pb-32 flex justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
        <Footer />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="overflow-x-hidden bg-secondary">
        <Navbar />
        <div className="pt-32 pb-32 text-center">
          <h1 className="text-3xl font-black text-foreground mb-4">Artikel Tidak Ditemukan</h1>
          <p className="text-muted-foreground mb-8">Artikel yang Anda cari tidak tersedia.</p>
          <Link to="/berita" className="px-8 py-4 bg-primary text-primary-foreground font-black rounded-2xl">
            Kembali ke Blog
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentName || !commentText) return;
    const initials = commentName.split(" ").map(n => n[0]).join("").toUpperCase().substring(0, 2);
    setComments([{ initials, name: commentName, time: "Baru Saja", text: commentText, color: "bg-primary text-primary-foreground" }, ...comments]);
    setCommentName("");
    setCommentEmail("");
    setCommentText("");
  };

  const currentUrl = typeof window !== "undefined" ? encodeURIComponent(window.location.href) : "";
  const shareTitle = encodeURIComponent(article.title + " - SCI Bandung");
  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "";
    return new Date(dateStr).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  };
  const category = (article.categories || [])[0] || "Artikel";

  return (
    <div className="overflow-x-hidden bg-secondary">
      <Navbar />

      {/* Article Header */}
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-background pt-28 pb-8"
      >
        <div className="container mx-auto px-6 max-w-4xl">
          <nav className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-widest mb-8">
            <Link to="/berita" className="hover:text-primary transition-colors">Blog</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-primary">{category}</span>
          </nav>

          <h1 className="text-3xl lg:text-5xl font-black text-foreground leading-tight mb-8 tracking-tight">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-6 pb-8 border-b border-border">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                <User className="text-primary" />
              </div>
              <div>
                <p className="font-black text-foreground text-sm">Tim Akademik SCI</p>
                <p className="text-xs text-muted-foreground font-bold">Diterbitkan {formatDate(article.published_at || article.created_at)}</p>
              </div>
            </div>
            <div className="flex items-center gap-5 text-muted-foreground">
              <span className="text-[10px] font-black uppercase tracking-widest">Bagikan:</span>
              <div className="flex items-center gap-4">
                <a href={`https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-all hover:scale-110"><Facebook className="w-5 h-5" /></a>
                <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${currentUrl}`} target="_blank" rel="noopener noreferrer" className="hover:text-blue-700 transition-all hover:scale-110"><Linkedin className="w-5 h-5" /></a>
                <a href={`https://api.whatsapp.com/send?text=${shareTitle}%20${currentUrl}`} target="_blank" rel="noopener noreferrer" className="hover:text-green-500 transition-all hover:scale-110"><MessageCircle className="w-5 h-5" /></a>
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12 lg:py-20">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Article */}
          <article className="lg:w-2/3">
            {article.featured_image && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6 }}
                className="rounded-[3rem] overflow-hidden mb-12 shadow-2xl h-[300px] lg:h-[500px]"
              >
                <img src={article.featured_image} alt={article.image_alt_text || article.title} className="w-full h-full object-cover" />
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="article-content text-lg prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: article.content || "" }}
            />

            {/* Tags */}
            {article.tags && article.tags.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5 }}
                className="mt-16 pt-8 border-t border-border flex flex-wrap gap-3"
              >
                {article.tags.map((tag) => (
                  <span key={tag} className="px-4 py-2 bg-secondary text-muted-foreground rounded-full text-xs font-bold hover:bg-primary/5 hover:text-primary transition-colors cursor-pointer">
                    #{tag}
                  </span>
                ))}
              </motion.div>
            )}

            {/* Comments */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="mt-24 pt-12 border-t border-border"
            >
              <div className="flex items-center gap-3 mb-10">
                <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-primary-foreground">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <h3 className="text-3xl font-black text-foreground tracking-tight">Diskusi & Komentar</h3>
              </div>

              <div className="bg-background rounded-[2.5rem] p-8 lg:p-10 shadow-sm border border-border mb-16">
                <h4 className="font-black text-foreground mb-6">Tinggalkan Pesan Anda</h4>
                <form onSubmit={handleSubmitComment} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground pl-2">Nama Lengkap</label>
                      <input type="text" value={commentName} onChange={(e) => setCommentName(e.target.value)} placeholder="Nama Anda" required className="w-full px-6 py-4 rounded-2xl bg-secondary border border-border focus:bg-background focus:border-primary outline-none transition-all font-medium text-foreground" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground pl-2">Email (Privat)</label>
                      <input type="email" value={commentEmail} onChange={(e) => setCommentEmail(e.target.value)} placeholder="email@contoh.com" required className="w-full px-6 py-4 rounded-2xl bg-secondary border border-border focus:bg-background focus:border-primary outline-none transition-all font-medium text-foreground" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground pl-2">Komentar</label>
                    <textarea rows={5} value={commentText} onChange={(e) => setCommentText(e.target.value)} placeholder="Apa pendapat Anda mengenai artikel ini?" required className="w-full px-6 py-4 rounded-2xl bg-secondary border border-border focus:bg-background focus:border-primary outline-none transition-all font-medium resize-none text-foreground" />
                  </div>
                  <button type="submit" className="px-10 py-5 bg-primary text-primary-foreground font-black rounded-2xl hover:opacity-90 transition-all shadow-xl uppercase tracking-widest text-sm flex items-center gap-2">
                    Kirim Komentar <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>

              <div className="space-y-8">
                <h4 className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground mb-8 pl-2">{comments.length} Komentar Terbaru</h4>
                {comments.map((comment, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-6"
                  >
                    <div className={`w-12 h-12 rounded-2xl ${comment.color} shrink-0 flex items-center justify-center font-black shadow-inner`}>{comment.initials}</div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <h5 className="font-black text-foreground">{comment.name}</h5>
                        <span className="text-[10px] font-bold text-muted-foreground uppercase">{comment.time}</span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">{comment.text}</p>
                      <button className="text-[10px] font-black text-primary uppercase tracking-widest hover:opacity-70 transition-colors">Balas</button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          </article>

          {/* Sidebar */}
          <aside className="lg:w-1/3 space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className="bg-background rounded-[2.5rem] p-10 shadow-sm border border-border"
            >
              <h4 className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-6">Penulis</h4>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-3xl bg-primary flex items-center justify-center text-primary-foreground">
                  <GraduationCap className="w-8 h-8" />
                </div>
                <div>
                  <h5 className="font-black text-foreground text-lg">Tim Akademik SCI</h5>
                  <p className="text-xs font-bold text-primary uppercase tracking-widest">Pusat Kurikulum</p>
                </div>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">Bertanggung jawab dalam merancang sinkronisasi antara kurikulum nasional, tahfidz, dan teknologi digital di semua jenjang.</p>
              <button className="w-full py-4 border-2 border-border rounded-2xl text-sm font-black hover:bg-secondary transition-all text-foreground">Lihat Profil Tim</button>
            </motion.div>

            {/* Related Content */}
            {relatedPosts.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="space-y-6"
              >
                <h4 className="text-xs font-black uppercase tracking-widest text-muted-foreground pl-4">Rekomendasi Lainnya</h4>
                {relatedPosts.map((post) => (
                  <Link key={post.id} to={`/berita/${post.slug}`} className="block p-6 bg-background rounded-3xl border border-border hover:-translate-y-1 transition-all duration-400 shadow-sm group">
                    <span className="text-[10px] font-black text-primary uppercase tracking-widest mb-2 block">
                      {(post.categories || [])[0] || "Artikel"}
                    </span>
                    <h5 className="font-black text-foreground group-hover:text-primary transition-colors leading-tight">{post.title}</h5>
                  </Link>
                ))}
              </motion.div>
            )}

            {/* Sticky CTA */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-primary rounded-[2.5rem] p-10 text-primary-foreground relative overflow-hidden sticky top-28 shadow-xl"
            >
              <div className="relative z-10">
                <h4 className="text-2xl font-black mb-4 leading-tight">Siapkan Masa Depan Mereka Sekarang</h4>
                <p className="text-primary-foreground/70 text-sm mb-8">Pendaftaran Gelombang II TA 2026/2027 telah dibuka untuk jenjang MI, MTs, dan MA.</p>
                <Link to="/daftar" className="block w-full py-4 bg-accent text-accent-foreground font-black rounded-2xl hover:opacity-90 transition-all shadow-lg text-sm uppercase tracking-widest text-center">Daftar Sekarang</Link>
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary-foreground/10 rounded-full blur-3xl" />
            </motion.div>
          </aside>
        </div>
      </main>

      {/* Newsletter CTA */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="container mx-auto px-6 pb-32"
      >
        <div className="bg-accent rounded-[4rem] p-10 lg:p-20 flex flex-col lg:flex-row items-center gap-12 relative overflow-hidden shadow-2xl">
          <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-accent-foreground/10 rounded-full blur-[80px]" />
          <div className="lg:w-1/2 relative z-10 space-y-6">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-accent shadow-xl">
              <Mail className="w-8 h-8" />
            </div>
            <h2 className="text-4xl font-black text-accent-foreground leading-tight">Suka dengan Artikel Ini?</h2>
            <p className="text-accent-foreground/80 text-lg font-bold">Dapatkan wawasan mingguan seputar teknologi dan pendidikan Islam langsung di inbox Anda.</p>
          </div>
          <div className="lg:w-1/2 w-full relative z-10">
            <div className="flex flex-col sm:flex-row gap-4">
              <input type="email" placeholder="Alamat Email Anda" className="flex-1 px-8 py-5 rounded-2xl bg-background/50 border border-accent-foreground/10 text-accent-foreground placeholder:text-accent-foreground/40 font-bold outline-none focus:bg-background transition-all shadow-inner" />
              <button className="px-10 py-5 bg-primary text-primary-foreground font-black rounded-2xl hover:opacity-90 transition-all shadow-xl uppercase tracking-widest text-sm">Ikuti Wawasan</button>
            </div>
          </div>
        </div>
      </motion.section>

      <Footer />
    </div>
  );
};

export default BlogDetail;
