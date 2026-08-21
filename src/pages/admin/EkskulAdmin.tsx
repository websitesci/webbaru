import { useEffect, useState, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Trash2, Upload, Loader2, Eye, EyeOff } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type Ekskul = {
  id: string;
  title: string;
  category: string[];
  category_label: string | null;
  description: string | null;
  detail_desc: string | null;
  schedule: string | null;
  image_url: string | null;
  image_alt_text: string | null;
  icon_name: string | null;
  color_class: string | null;
  bg_class: string | null;
  sort_order: number | null;
  is_active: boolean | null;
};

const categoryOptions = [
  { value: "olahraga", label: "Olahraga" },
  { value: "stem", label: "STEM" },
  { value: "seni", label: "Seni & Bahasa" },
  { value: "leadership", label: "Leadership" },
  { value: "akademik", label: "Akademik" },
];

const iconOptions = [
  "Target", "Code", "Mic", "Wind", "Cpu", "Palette", "Users", "BookOpen", "Calculator", "Languages", "Sparkles",
];

const colorOptions = [
  { value: "text-emerald-600", label: "Emerald" },
  { value: "text-blue-600", label: "Blue" },
  { value: "text-purple-600", label: "Purple" },
  { value: "text-amber-600", label: "Amber" },
  { value: "text-indigo-600", label: "Indigo" },
  { value: "text-orange-600", label: "Orange" },
  { value: "text-rose-600", label: "Rose" },
  { value: "text-teal-600", label: "Teal" },
  { value: "text-cyan-600", label: "Cyan" },
  { value: "text-primary", label: "Primary" },
];

const emptyForm = {
  title: "",
  category: [] as string[],
  category_label: "",
  description: "",
  detail_desc: "",
  schedule: "",
  image_url: "",
  image_alt_text: "",
  icon_name: "Sparkles",
  color_class: "text-primary",
};

const EkskulAdmin = () => {
  const [items, setItems] = useState<Ekskul[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const fetchItems = async () => {
    const { data } = await supabase.from("extracurriculars").select("*").order("sort_order");
    if (data) setItems(data);
  };

  useEffect(() => { fetchItems(); }, []);

  const handleEdit = (item: Ekskul) => {
    setEditId(item.id);
    setForm({
      title: item.title,
      category: item.category || [],
      category_label: item.category_label || "",
      description: item.description || "",
      detail_desc: item.detail_desc || "",
      schedule: item.schedule || "",
      image_url: item.image_url || "",
      image_alt_text: item.image_alt_text || "",
      icon_name: item.icon_name || "Sparkles",
      color_class: item.color_class || "text-primary",
    });
    setOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const path = `ekskul/${Date.now()}.${file.name.split(".").pop()}`;
    const { error } = await supabase.storage.from("media").upload(path, file);
    if (error) return;
    const { data: { publicUrl } } = supabase.storage.from("media").getPublicUrl(path);
    setForm((f) => ({ ...f, image_url: publicUrl }));
  };

  const toggleCategory = (cat: string) => {
    setForm((f) => ({
      ...f,
      category: f.category.includes(cat)
        ? f.category.filter((c) => c !== cat)
        : [...f.category, cat],
    }));
  };

  const handleSubmit = async () => {
    if (!form.title) {
      toast({ title: "Judul wajib diisi", variant: "destructive" });
      return;
    }
    setLoading(true);
    const payload = {
      title: form.title,
      category: form.category,
      category_label: form.category_label || null,
      description: form.description || null,
      detail_desc: form.detail_desc || null,
      schedule: form.schedule || null,
      image_url: form.image_url || null,
      image_alt_text: form.image_alt_text || null,
      icon_name: form.icon_name,
      color_class: form.color_class,
      updated_at: new Date().toISOString(),
    };

    const { error } = editId
      ? await supabase.from("extracurriculars").update(payload).eq("id", editId)
      : await supabase.from("extracurriculars").insert(payload);

    if (!error) {
      toast({ title: editId ? "Ekskul diperbarui" : "Ekskul ditambahkan" });
      setOpen(false);
      setForm(emptyForm);
      setEditId(null);
      fetchItems();
    } else {
      toast({ title: "Gagal menyimpan", description: error.message, variant: "destructive" });
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus ekskul ini?")) return;
    await supabase.from("extracurriculars").delete().eq("id", id);
    toast({ title: "Ekskul dihapus" });
    fetchItems();
  };

  const handleToggleActive = async (item: Ekskul) => {
    await supabase.from("extracurriculars").update({ is_active: !item.is_active }).eq("id", item.id);
    toast({ title: item.is_active ? "Ekskul dinonaktifkan" : "Ekskul diaktifkan" });
    fetchItems();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black text-foreground">Kelola Ekstrakurikuler</h1>
        <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) { setEditId(null); setForm(emptyForm); } }}>
          <DialogTrigger asChild><Button><Plus className="w-4 h-4 mr-2" />Tambah Ekskul</Button></DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader><DialogTitle>{editId ? "Edit Ekskul" : "Tambah Ekskul"}</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-bold">Judul *</label>
                <Input value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold">Kategori</label>
                <div className="flex flex-wrap gap-2">
                  {categoryOptions.map((cat) => (
                    <button
                      key={cat.value}
                      type="button"
                      onClick={() => toggleCategory(cat.value)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${
                        form.category.includes(cat.value)
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-secondary text-muted-foreground border-border"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold">Label Kategori</label>
                  <Input value={form.category_label} onChange={(e) => setForm((f) => ({ ...f, category_label: e.target.value }))} placeholder="e.g. Olahraga, STEM..." />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold">Jadwal</label>
                  <Input value={form.schedule} onChange={(e) => setForm((f) => ({ ...f, schedule: e.target.value }))} placeholder="e.g. Sabtu Pagi" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold">Deskripsi Singkat</label>
                <Textarea value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} rows={2} />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold">Deskripsi Lengkap</label>
                <Textarea value={form.detail_desc} onChange={(e) => setForm((f) => ({ ...f, detail_desc: e.target.value }))} rows={5} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold">Icon</label>
                  <Select value={form.icon_name} onValueChange={(v) => setForm((f) => ({ ...f, icon_name: v }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {iconOptions.map((icon) => (
                        <SelectItem key={icon} value={icon}>{icon}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold">Warna</label>
                  <Select value={form.color_class} onValueChange={(v) => setForm((f) => ({ ...f, color_class: v }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {colorOptions.map((c) => (
                        <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {form.image_url && <img src={form.image_url} alt="Preview" className="w-full h-40 object-cover rounded-lg" />}
              <Button type="button" variant="outline" className="w-full" onClick={() => fileRef.current?.click()}>
                <Upload className="w-4 h-4 mr-2" />Upload Gambar
              </Button>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />

              <div className="space-y-2">
                <label className="text-sm font-bold">Image Alt Text</label>
                <Input value={form.image_alt_text} onChange={(e) => setForm((f) => ({ ...f, image_alt_text: e.target.value }))} />
              </div>

              <Button onClick={handleSubmit} className="w-full" disabled={loading}>
                {loading && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
                {editId ? "Simpan Perubahan" : "Tambah Ekskul"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <Card key={item.id} className="overflow-hidden">
            {item.image_url && (
              <img src={item.image_url} alt={item.image_alt_text || item.title} className="w-full h-40 object-cover" />
            )}
            <CardContent className="p-4 space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm">{item.title}</h3>
                <Badge variant={item.is_active ? "default" : "secondary"} className="text-[10px]">
                  {item.is_active ? "Aktif" : "Nonaktif"}
                </Badge>
              </div>
              <div className="flex flex-wrap gap-1">
                {(item.category || []).map((c) => (
                  <Badge key={c} variant="outline" className="text-[10px]">{c}</Badge>
                ))}
              </div>
              <p className="text-xs text-muted-foreground line-clamp-2">{item.description}</p>
              <div className="flex gap-2 pt-2">
                <Button variant="ghost" size="sm" onClick={() => handleEdit(item)}>
                  <Edit className="w-3 h-3 mr-1" />Edit
                </Button>
                <Button variant="ghost" size="sm" onClick={() => handleToggleActive(item)}>
                  {item.is_active ? <EyeOff className="w-3 h-3 mr-1" /> : <Eye className="w-3 h-3 mr-1" />}
                  {item.is_active ? "Nonaktifkan" : "Aktifkan"}
                </Button>
                <Button variant="ghost" size="sm" onClick={() => handleDelete(item.id)} className="text-destructive">
                  <Trash2 className="w-3 h-3 mr-1" />Hapus
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {items.length === 0 && <p className="col-span-3 text-center py-8 text-muted-foreground">Belum ada data ekstrakurikuler</p>}
      </div>
    </div>
  );
};

export default EkskulAdmin;
