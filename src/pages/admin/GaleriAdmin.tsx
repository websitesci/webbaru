import { useEffect, useState, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Edit, Trash2, Upload, Loader2, GripVertical } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const GALLERY_CATEGORIES = [
  { key: "kelas", label: "Ruang Kelas" },
  { key: "lab", label: "Lab Komputer & AI" },
  { key: "science", label: "Lab Science" },
  { key: "seni", label: "Bengkel Seni" },
  { key: "aula", label: "Aula" },
  { key: "mesjid", label: "Masjid Jami'" },
  { key: "asrama", label: "Asrama" },
  { key: "olahraga", label: "Olahraga" },
];

type GalleryImage = {
  id: string;
  title: string;
  description: string | null;
  category: string;
  tag: string | null;
  image_url: string;
  image_alt_text: string | null;
  is_active: boolean;
  sort_order: number | null;
};

const emptyForm = { title: "", description: "", category: "", tag: "", image_url: "", image_alt_text: "" };

const SortableCard = ({ img, onEdit, onDelete }: { img: GalleryImage; onEdit: (img: GalleryImage) => void; onDelete: (id: string) => void }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: img.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const catLabel = GALLERY_CATEGORIES.find((c) => c.key === img.category)?.label || img.category;

  return (
    <Card ref={setNodeRef} style={style} className="overflow-hidden">
      <div className="relative">
        <button {...attributes} {...listeners} className="absolute top-2 left-2 z-10 bg-background/80 rounded p-1 cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground">
          <GripVertical className="w-4 h-4" />
        </button>
        {img.sort_order !== null && (
          <span className="absolute top-2 right-2 z-10 bg-background/80 rounded px-2 py-0.5 text-xs font-bold text-muted-foreground">
            #{(img.sort_order ?? 0) + 1}
          </span>
        )}
        <img src={img.image_url} alt={img.image_alt_text || img.title} className="w-full h-40 object-cover" />
      </div>
      <CardContent className="p-4 space-y-2">
        <h3 className="font-bold text-sm">{img.title}</h3>
        <p className="text-xs text-muted-foreground">{catLabel}</p>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => onEdit(img)}>
            <Edit className="w-3 h-3 mr-1" />Edit
          </Button>
          <Button variant="ghost" size="sm" onClick={() => onDelete(img.id)} className="text-destructive">
            <Trash2 className="w-3 h-3 mr-1" />Hapus
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

const GaleriAdmin = () => {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const fetchImages = async () => {
    const { data } = await supabase.from("gallery_images").select("*").order("sort_order");
    if (data) setImages(data);
  };

  useEffect(() => { fetchImages(); }, []);

  const handleEdit = (img: GalleryImage) => {
    setEditId(img.id);
    setForm({
      title: img.title,
      description: img.description || "",
      category: img.category,
      tag: img.tag || "",
      image_url: img.image_url,
      image_alt_text: img.image_alt_text || "",
    });
    setOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const path = `gallery/${Date.now()}.${file.name.split(".").pop()}`;
    const { error } = await supabase.storage.from("media").upload(path, file);
    if (error) return;
    const { data: { publicUrl } } = supabase.storage.from("media").getPublicUrl(path);
    setForm((f) => ({ ...f, image_url: publicUrl }));
  };

  const handleSubmit = async () => {
    if (!form.title || !form.category || !form.image_url) {
      toast({ title: "Judul, kategori, dan gambar wajib diisi", variant: "destructive" });
      return;
    }
    setLoading(true);
    const payload = {
      title: form.title,
      description: form.description || null,
      category: form.category,
      tag: form.tag || null,
      image_url: form.image_url,
      image_alt_text: form.image_alt_text || null,
    };

    const { error } = editId
      ? await supabase.from("gallery_images").update(payload).eq("id", editId)
      : await supabase.from("gallery_images").insert(payload);

    if (!error) {
      toast({ title: editId ? "Foto diperbarui" : "Foto ditambahkan" });
      setOpen(false);
      setForm(emptyForm);
      setEditId(null);
      fetchImages();
    } else {
      toast({ title: "Gagal menyimpan", variant: "destructive" });
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus foto ini?")) return;
    await supabase.from("gallery_images").delete().eq("id", id);
    toast({ title: "Foto dihapus" });
    fetchImages();
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = images.findIndex((img) => img.id === active.id);
    const newIndex = images.findIndex((img) => img.id === over.id);
    const reordered = arrayMove(images, oldIndex, newIndex);
    setImages(reordered);

    const updates = reordered.map((img, i) => ({ id: img.id, sort_order: i }));
    for (const u of updates) {
      await supabase.from("gallery_images").update({ sort_order: u.sort_order }).eq("id", u.id);
    }
    toast({ title: "Urutan galeri diperbarui" });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black text-foreground">Kelola Galeri</h1>
        <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) { setEditId(null); setForm(emptyForm); } }}>
          <DialogTrigger asChild><Button><Plus className="w-4 h-4 mr-2" />Tambah Foto</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>{editId ? "Edit Foto" : "Tambah Foto"}</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-bold">Judul</label>
                <Input value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Deskripsi</label>
                <Input value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Kategori</label>
                <Select value={form.category} onValueChange={(val) => setForm((f) => ({ ...f, category: val }))}>
                  <SelectTrigger><SelectValue placeholder="Pilih kategori..." /></SelectTrigger>
                  <SelectContent>
                    {GALLERY_CATEGORIES.map((cat) => (
                      <SelectItem key={cat.key} value={cat.key}>{cat.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {form.image_url && <img src={form.image_url} alt="Preview" className="w-full h-40 object-cover rounded-lg" />}
              <Button type="button" variant="outline" className="w-full" onClick={() => fileRef.current?.click()}>
                <Upload className="w-4 h-4 mr-2" />Upload Foto
              </Button>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
              <div className="space-y-2">
                <label className="text-sm font-bold">Image Alt Text</label>
                <Input value={form.image_alt_text} onChange={(e) => setForm((f) => ({ ...f, image_alt_text: e.target.value }))} />
              </div>
              <Button onClick={handleSubmit} className="w-full" disabled={loading}>
                {loading && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
                {editId ? "Simpan Perubahan" : "Tambah Foto"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <p className="text-xs text-muted-foreground">Seret kartu untuk mengatur urutan tampil galeri.</p>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={images.map((img) => img.id)} strategy={rectSortingStrategy}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {images.map((img) => (
              <SortableCard key={img.id} img={img} onEdit={handleEdit} onDelete={handleDelete} />
            ))}
            {images.length === 0 && <p className="col-span-3 text-center py-8 text-muted-foreground">Belum ada foto</p>}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
};

export default GaleriAdmin;
