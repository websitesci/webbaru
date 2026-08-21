import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { Loader2, Save, ArrowLeft, Upload, X, Send, FileEdit } from "lucide-react";
import RichTextEditor from "@/components/admin/RichTextEditor";
import { useRef } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

const BLOG_CATEGORIES = [
  { key: "lingkungan", label: "Lingkungan" },
  { key: "pendidikan", label: "Pendidikan" },
  { key: "karya-santri", label: "Karya Santri" },
  { key: "prestasi", label: "Prestasi" },
  { key: "newsletter", label: "Newsletter" },
  { key: "spiritualitas", label: "Spiritualitas" },
];

const BeritaForm = () => {
  const { id } = useParams();
  const isEdit = id && id !== "baru";
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, isAdmin } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: "",
    slug: "",
    summary: "",
    meta_description: "",
    content: "",
    featured_image: "",
    image_alt_text: "",
    categories: "",
    status: "draft",
  });

  useEffect(() => {
    if (isEdit) {
      supabase.from("blog_posts").select("*").eq("id", id).single().then(({ data }) => {
        if (data) {
          setForm({
            title: data.title || "",
            slug: data.slug || "",
            summary: data.summary || "",
            meta_description: data.meta_description || "",
            content: data.content || "",
            featured_image: data.featured_image || "",
            image_alt_text: data.image_alt_text || "",
            categories: (data.categories || []).join(", "),
            status: data.status || "draft",
          });
        }
      });
    }
  }, [id, isEdit]);

  const generateSlug = (title: string) =>
    title.toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").trim();

  const handleTitleChange = (title: string) => {
    setForm((f) => ({ ...f, title, slug: isEdit ? f.slug : generateSlug(title) }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const ext = file.name.split(".").pop();
    const path = `blog/featured-${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from("media").upload(path, file);
    if (error) { toast({ title: "Upload gagal", variant: "destructive" }); return; }
    const { data: { publicUrl } } = supabase.storage.from("media").getPublicUrl(path);
    setForm((f) => ({ ...f, featured_image: publicUrl }));
  };

  const handleSubmit = async (status: string) => {
    if (!form.title || !form.slug) {
      toast({ title: "Judul dan slug wajib diisi", variant: "destructive" });
      return;
    }
    // Editor cannot publish directly
    if (!isAdmin && status === "published") {
      toast({ title: "Hanya admin yang bisa menerbitkan artikel", variant: "destructive" });
      return;
    }
    setLoading(true);
    const payload = {
      title: form.title,
      slug: form.slug,
      summary: form.summary || null,
      meta_description: form.meta_description || null,
      content: form.content || null,
      featured_image: form.featured_image || null,
      image_alt_text: form.image_alt_text || null,
      categories: form.categories ? form.categories.split(",").map((c) => c.trim()) : [],
      tags: [] as string[],
      status,
      author_id: user?.id,
      published_at: status === "published" ? new Date().toISOString() : null,
      updated_at: new Date().toISOString(),
    };

    const { error } = isEdit
      ? await supabase.from("blog_posts").update(payload).eq("id", id)
      : await supabase.from("blog_posts").insert(payload);

    if (error) {
      toast({ title: "Gagal menyimpan", description: error.message, variant: "destructive" });
    } else {
      const messages: Record<string, string> = {
        published: "Artikel diterbitkan!",
        review: "Artikel dikirim untuk review!",
        draft: "Draft disimpan!",
      };
      toast({ title: messages[status] || "Disimpan!" });
      navigate("/pengelola/berita");
    }
    setLoading(false);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate("/pengelola/berita")}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <h1 className="text-2xl font-black text-foreground">{isEdit ? "Edit Artikel" : "Tulis Artikel Baru"}</h1>
        {isEdit && (
          <Badge variant={form.status === "published" ? "default" : form.status === "review" ? "outline" : "secondary"}>
            {form.status === "published" ? "Terbit" : form.status === "review" ? "Review" : "Draft"}
          </Badge>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader><CardTitle className="text-lg">Konten</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-bold">Judul Artikel</label>
                <Input value={form.title} onChange={(e) => handleTitleChange(e.target.value)} placeholder="Judul artikel..." />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Slug (URL)</label>
                <Input value={form.slug} onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))} placeholder="slug-artikel" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Isi Artikel</label>
                <RichTextEditor content={form.content} onChange={(html) => setForm((f) => ({ ...f, content: html }))} />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader><CardTitle className="text-lg">SEO & Meta</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-bold">Ringkasan</label>
                <Textarea value={form.summary} onChange={(e) => setForm((f) => ({ ...f, summary: e.target.value }))} placeholder="Ringkasan singkat untuk preview..." rows={3} />
                <p className="text-xs text-muted-foreground">{form.summary.length}/160 karakter</p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Meta Description (SEO & WhatsApp)</label>
                <Textarea value={form.meta_description} onChange={(e) => setForm((f) => ({ ...f, meta_description: e.target.value }))} placeholder="Deskripsi untuk mesin pencari dan pratinjau WhatsApp..." rows={3} />
                <p className="text-xs text-muted-foreground">{form.meta_description.length}/160 karakter</p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Kategori</label>
                <Select onValueChange={(val) => {
                  const current = form.categories ? form.categories.split(",").map(c => c.trim()).filter(Boolean) : [];
                  if (!current.includes(val)) {
                    setForm((f) => ({ ...f, categories: [...current, val].join(", ") }));
                  }
                }}>
                  <SelectTrigger><SelectValue placeholder="Pilih kategori..." /></SelectTrigger>
                  <SelectContent>
                    {BLOG_CATEGORIES.map((cat) => (
                      <SelectItem key={cat.key} value={cat.key}>{cat.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <div className="flex flex-wrap gap-1">
                  {form.categories.split(",").map(c => c.trim()).filter(Boolean).map((cat) => (
                    <Badge key={cat} variant="secondary" className="gap-1">
                      {BLOG_CATEGORIES.find(c => c.key === cat)?.label || cat}
                      <X className="w-3 h-3 cursor-pointer" onClick={() => {
                        const updated = form.categories.split(",").map(c => c.trim()).filter(c => c !== cat).join(", ");
                        setForm((f) => ({ ...f, categories: updated }));
                      }} />
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-lg">Gambar Utama</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {form.featured_image && (
                <img src={form.featured_image} alt={form.image_alt_text || "Preview"} className="w-full h-40 object-cover rounded-lg" />
              )}
              <Button type="button" variant="outline" className="w-full" onClick={() => fileInputRef.current?.click()}>
                <Upload className="w-4 h-4 mr-2" />Upload Gambar
              </Button>
              <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
              <div className="space-y-2">
                <label className="text-sm font-bold">Image Alt Text</label>
                <Input value={form.image_alt_text} onChange={(e) => setForm((f) => ({ ...f, image_alt_text: e.target.value }))} placeholder="Deskripsi gambar untuk SEO..." />
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col gap-2">
            {isAdmin && (
              <Button onClick={() => handleSubmit("published")} disabled={loading}>
                {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                Terbitkan
              </Button>
            )}
            <Button variant={isAdmin ? "outline" : "default"} onClick={() => handleSubmit("review")} disabled={loading}>
              <Send className="w-4 h-4 mr-2" />
              Kirim untuk Review
            </Button>
            <Button variant="outline" onClick={() => handleSubmit("draft")} disabled={loading}>
              <FileEdit className="w-4 h-4 mr-2" />
              Simpan Draft
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BeritaForm;
