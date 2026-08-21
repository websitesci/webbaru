import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trash2, Shield, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";

type ManagedUser = {
  id: string;
  email: string;
  full_name: string | null;
  role: string | null;
  created_at: string;
};

const callManageUsers = async (action: string, params: Record<string, unknown> = {}) => {
  const { data: { session } } = await supabase.auth.getSession();
  const res = await supabase.functions.invoke("manage-users", {
    body: { action, ...params },
  });
  if (res.error) throw new Error(res.error.message);
  if (res.data?.error) throw new Error(res.data.error);
  return res.data;
};

const UserManagement = () => {
  const [users, setUsers] = useState<ManagedUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ email: "", password: "", full_name: "", role: "editor" });
  const { toast } = useToast();
  const { user: currentUser } = useAuth();

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const data = await callManageUsers("list");
      setUsers(data);
    } catch (err: any) {
      toast({ title: "Gagal memuat data", description: err.message, variant: "destructive" });
    }
    setLoading(false);
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleCreate = async () => {
    if (!form.email || !form.password || !form.role) {
      toast({ title: "Email, password, dan role wajib diisi", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    try {
      await callManageUsers("create", {
        email: form.email,
        password: form.password,
        full_name: form.full_name || null,
        role: form.role,
      });
      toast({ title: "User berhasil ditambahkan" });
      setOpen(false);
      setForm({ email: "", password: "", full_name: "", role: "editor" });
      fetchUsers();
    } catch (err: any) {
      toast({ title: "Gagal menambah user", description: err.message, variant: "destructive" });
    }
    setSubmitting(false);
  };

  const handleUpdateRole = async (userId: string, role: string) => {
    try {
      await callManageUsers("update_role", { user_id: userId, role });
      toast({ title: "Role diperbarui" });
      fetchUsers();
    } catch (err: any) {
      toast({ title: "Gagal mengubah role", description: err.message, variant: "destructive" });
    }
  };

  const handleDelete = async (userId: string) => {
    if (!confirm("Yakin ingin menghapus user ini? Aksi ini tidak bisa dibatalkan.")) return;
    try {
      await callManageUsers("delete", { user_id: userId });
      toast({ title: "User dihapus" });
      fetchUsers();
    } catch (err: any) {
      toast({ title: "Gagal menghapus", description: err.message, variant: "destructive" });
    }
  };

  const getRoleBadge = (role: string | null) => {
    if (role === "admin") return <Badge>Admin</Badge>;
    if (role === "editor") return <Badge variant="outline">Editor</Badge>;
    return <Badge variant="secondary">No Role</Badge>;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black text-foreground">Manajemen User</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="w-4 h-4 mr-2" />Tambah User</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Tambah User Baru</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-bold">Nama Lengkap</label>
                <Input value={form.full_name} onChange={(e) => setForm((f) => ({ ...f, full_name: e.target.value }))} placeholder="Nama lengkap..." />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Email</label>
                <Input type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} placeholder="email@sekolahcintailmu.sch.id" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Password</label>
                <Input type="password" value={form.password} onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))} placeholder="Minimal 6 karakter" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Role</label>
                <Select value={form.role} onValueChange={(val) => setForm((f) => ({ ...f, role: val }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="editor">Editor</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  <strong>Editor:</strong> menulis & mengirim artikel untuk review. <strong>Admin:</strong> akses penuh ke semua modul.
                </p>
              </div>
              <Button onClick={handleCreate} className="w-full" disabled={submitting}>
                {submitting && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
                Tambah User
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
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Terdaftar</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8">
                  <Loader2 className="w-5 h-5 animate-spin mx-auto text-muted-foreground" />
                </TableCell>
              </TableRow>
            ) : users.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">Belum ada user</TableCell>
              </TableRow>
            ) : (
              users.map((u) => (
                <TableRow key={u.id}>
                  <TableCell className="font-medium">{u.full_name || "—"}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{u.email}</TableCell>
                  <TableCell>
                    {u.id === currentUser?.id ? (
                      getRoleBadge(u.role)
                    ) : (
                      <Select value={u.role || ""} onValueChange={(val) => handleUpdateRole(u.id, val)}>
                        <SelectTrigger className="w-28 h-8">
                          <SelectValue>{getRoleBadge(u.role)}</SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="admin">Admin</SelectItem>
                          <SelectItem value="editor">Editor</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  </TableCell>
                  <TableCell className="text-sm">{new Date(u.created_at).toLocaleDateString("id-ID")}</TableCell>
                  <TableCell className="text-right">
                    {u.id !== currentUser?.id && (
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(u.id)}>
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default UserManagement;
