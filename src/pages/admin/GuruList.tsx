import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Edit, Trash2, Upload, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useRef } from "react";

type Teacher = {
  id: string;
  name: string;
  position: string;
  department: string;
  specialization: string | null;
  education: string | null;
  experience: string | null;
  achievements: string[];
  image_url: string | null;
  image_alt_text: string | null;
  sort_order: number;
  is_active: boolean;
};

const emptyForm = {
  name: "", position: "", department: "", specialization: "", education: "",
  experience: "", achievements: "", image_url: "", image_alt_text: "", sort_order: 0, is_active: true,
};

const GuruList = () => {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const fetchTeachers = async () => {
    const { data } = await supabase.from("teachers").select("*").order("sort_order");
    if (data) setTeachers(data);
  };

  useEffect(() => { fetchTeachers(); }, []);

  const handleEdit = (t: Teacher) => {
    setEditId(t.id);
    setForm({
      name: t.name, position: t.position, department: t.department,
      specialization: t.specialization || "", education: t.education || "",
      experience: t.experience || "", achievements: (t.achievements || []).join("\n"),
      image_url: t.image_url || "", image_alt_text: t.image_alt_text || "",
      sort_order: t.sort_order, is_active: t.is_active,
    });
    setOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const path = `teachers/${Date.now()}.${file.name.split(".").pop()}`;
    const { error } = await supabase.storage.from("media").upload(path, file);
    if (error) return;
    const { data: { publicUrl } } = supabase.storage.from("media").getPublicUrl(path);
    setForm((f) => ({ ...f, image_url: publicUrl }));
  };

  const handleSubmit = async () => {
    if (!form.name || !form.position || !form.department) {
      toast({ title: "Nama, jabatan, dan departemen wajib diisi", variant: "destructive" });
      return;
    }
    setLoading(true);
    const payload = {
      name: form.name, position: form.position, department: form.department,
      specialization: form.specialization || null, education: form.education || null,
      experience: form.experience || null,
      achievements: form.achievements ? form.achievements.split("\n").filter(Boolean) : [],
      image_url: form.image_url || null, image_alt_text: form.image_alt_text || null,
      sort_order: form.sort_order, is_active: form.is_active,
      updated_at: new Date().toISOString(),
    };

    const { error } = editId
      ? await supabase.from("teachers").update(payload).eq("id", editId)
      : await supabase.from("teachers").insert(payload);

    if (!error) {
      toast({ title: editId ? "Guru diperbarui" : "Guru ditambahkan" });
      setOpen(false);
      setForm(emptyForm);
      setEditId(null);
      fetchTeachers();
    } else {
      toast({ title: "Gagal menyimpan", variant: "destructive" });
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Yakin hapus guru ini?")) return;
    await supabase.from("teachers").delete().eq("id", id);
    toast({ title: "Guru dihapus" });
    fetchTeachers();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black text-foreground">Kelola Data Guru</h1>
        <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) { setEditId(null); setForm(emptyForm); } }}>
          <DialogTrigger asChild>
            <Button><Plus className="w-4 h-4 mr-2" />Tambah Guru</Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader><DialogTitle>{editId ? "Edit Guru" : "Tambah Guru"}</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-bold">Nama</label>
                <Input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold">Jabatan</label>
                  <Input value={form.position} onChange={(e) => setForm((f) => ({ ...f, position: e.target.value }))} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold">Departemen</label>
                  <Input value={form.department} onChange={(e) => setForm((f) => ({ ...f, department: e.target.value }))} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Spesialisasi</label>
                <Input value={form.specialization} onChange={(e) => setForm((f) => ({ ...f, specialization: e.target.value }))} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold">Pendidikan</label>
                  <Input value={form.education} onChange={(e) => setForm((f) => ({ ...f, education: e.target.value }))} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold">Pengalaman</label>
                  <Input value={form.experience} onChange={(e) => setForm((f) => ({ ...f, experience: e.target.value }))} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Prestasi (satu per baris)</label>
                <Textarea value={form.achievements} onChange={(e) => setForm((f) => ({ ...f, achievements: e.target.value }))} rows={4} />
              </div>
              {form.image_url && <img src={form.image_url} alt="Preview" className="w-full h-32 object-cover rounded-lg" />}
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
                {editId ? "Simpan Perubahan" : "Tambah Guru"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-background rounded-lg border border-border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nama</TableHead>
              <TableHead>Jabatan</TableHead>
              <TableHead>Departemen</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {teachers.map((t) => (
              <TableRow key={t.id}>
                <TableCell className="font-medium">{t.name}</TableCell>
                <TableCell>{t.position}</TableCell>
                <TableCell>{t.department}</TableCell>
                <TableCell>{t.is_active ? "Aktif" : "Nonaktif"}</TableCell>
                <TableCell className="text-right space-x-2">
                  <Button variant="ghost" size="icon" onClick={() => handleEdit(t)}><Edit className="w-4 h-4" /></Button>
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(t.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                </TableCell>
              </TableRow>
            ))}
            {teachers.length === 0 && <TableRow><TableCell colSpan={5} className="text-center py-8 text-muted-foreground">Belum ada data guru</TableCell></TableRow>}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default GuruList;
