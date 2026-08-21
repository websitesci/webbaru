import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { toast } from "sonner";
import { Upload, FileCheck, LogOut, Save } from "lucide-react";

type FormData = {
  student_name: string;
  dob: string;
  address: string;
  parent_name: string;
  is_scholarship_applied: boolean;
  physical_submission: boolean;
};

const DOC_TYPES = [
  { key: "akta", label: "Akta Kelahiran", scholarshipOnly: false },
  { key: "kk", label: "Kartu Keluarga (KK)", scholarshipOnly: false },
  { key: "raport_terakhir", label: "Scan Raport Semester Terakhir", scholarshipOnly: true },
  { key: "sertifikat_prestasi", label: "Sertifikat Prestasi", scholarshipOnly: true },
] as const;

const STORAGE_KEY = "spmb_form_draft";

const FormulirSpmb = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [applicationId, setApplicationId] = useState<string | null>(null);
  const [uploadedDocs, setUploadedDocs] = useState<Record<string, string>>({});
  const [uploading, setUploading] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState<FormData>(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
    if (saved) {
      try { return JSON.parse(saved); } catch { /* ignore */ }
    }
    return {
      student_name: "",
      dob: "",
      address: "",
      parent_name: "",
      is_scholarship_applied: false,
      physical_submission: false,
    };
  });

  // Guard route + load existing application
  useEffect(() => {
    let mounted = true;
    (async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate("/auth-spmb", { replace: true });
        return;
      }
      if (!mounted) return;
      setUserId(session.user.id);

      const { data: app } = await supabase
        .from("applications")
        .select("*")
        .eq("user_id", session.user.id)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (app && mounted) {
        setApplicationId(app.id);
        // Prefer server data over draft if form belum dimodifikasi
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) {
          setForm({
            student_name: app.student_name ?? "",
            dob: app.dob ?? "",
            address: app.address ?? "",
            parent_name: app.parent_name ?? "",
            is_scholarship_applied: app.is_scholarship_applied,
            physical_submission: app.physical_submission,
          });
        }
        const { data: docs } = await supabase
          .from("documents")
          .select("doc_type, file_url")
          .eq("application_id", app.id);
        if (docs && mounted) {
          const map: Record<string, string> = {};
          docs.forEach((d) => { map[d.doc_type] = d.file_url; });
          setUploadedDocs(map);
        }
      }
      setLoading(false);
    })();
    return () => { mounted = false; };
  }, [navigate]);

  // Autosave ke localStorage (debounced)
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
    }, 400);
    return () => { if (saveTimer.current) clearTimeout(saveTimer.current); };
  }, [form]);

  const update = <K extends keyof FormData>(k: K, v: FormData[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const ensureApplication = async (): Promise<string | null> => {
    if (applicationId) return applicationId;
    if (!userId) return null;
    const { data, error } = await supabase
      .from("applications")
      .insert({ user_id: userId, ...form })
      .select("id")
      .single();
    if (error) { toast.error(error.message); return null; }
    setApplicationId(data.id);
    return data.id;
  };

  const handleUpload = async (docType: string, file: File) => {
    if (!userId) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Maksimal 5MB per file");
      return;
    }
    setUploading(docType);
    const appId = await ensureApplication();
    if (!appId) { setUploading(null); return; }

    const ext = file.name.split(".").pop();
    const path = `${userId}/${appId}/${docType}-${Date.now()}.${ext}`;
    const { error: upErr } = await supabase.storage.from("applicant-docs").upload(path, file, { upsert: true });
    if (upErr) { toast.error(upErr.message); setUploading(null); return; }

    // Delete previous record of this doc_type for this application
    await supabase.from("documents").delete().eq("application_id", appId).eq("doc_type", docType);
    const { error: dbErr } = await supabase.from("documents").insert({
      application_id: appId, doc_type: docType, file_url: path,
    });
    if (dbErr) { toast.error(dbErr.message); setUploading(null); return; }

    setUploadedDocs((d) => ({ ...d, [docType]: path }));
    toast.success(`${docType} berhasil diunggah`);
    setUploading(null);
  };

  const submit = async () => {
    if (!form.student_name || !form.dob || !form.address || !form.parent_name) {
      toast.error("Lengkapi semua data pokok");
      return;
    }
    if (!form.physical_submission) {
      const required = DOC_TYPES.filter((d) => !d.scholarshipOnly || form.is_scholarship_applied);
      const missing = required.filter((d) => !uploadedDocs[d.key]);
      if (missing.length) {
        toast.error(`Belum upload: ${missing.map((m) => m.label).join(", ")}`);
        return;
      }
    }
    setSubmitting(true);
    const appId = await ensureApplication();
    if (!appId) { setSubmitting(false); return; }
    const { error } = await supabase
      .from("applications")
      .update({ ...form, form_status: "submitted" })
      .eq("id", appId);
    setSubmitting(false);
    if (error) { toast.error(error.message); return; }
    localStorage.removeItem(STORAGE_KEY);
    toast.success("Formulir berhasil dikirim!");
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    navigate("/auth-spmb", { replace: true });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const docsDisabled = form.physical_submission;

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50 to-yellow-50 py-10 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-emerald-900">Formulir SPMB</h1>
            <p className="text-muted-foreground text-sm">Data tersimpan otomatis di perangkat Anda</p>
          </div>
          <Button variant="outline" size="sm" onClick={signOut}>
            <LogOut className="w-4 h-4 mr-1" /> Keluar
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Data Pokok Calon Siswa</CardTitle>
            <CardDescription>Isi sesuai dokumen resmi.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="student_name">Nama Lengkap Calon Siswa</Label>
                <Input id="student_name" value={form.student_name} onChange={(e) => update("student_name", e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dob">Tanggal Lahir</Label>
                <Input id="dob" type="date" value={form.dob} onChange={(e) => update("dob", e.target.value)} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Alamat</Label>
              <Textarea id="address" value={form.address} onChange={(e) => update("address", e.target.value)} rows={3} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="parent_name">Nama Orang Tua / Wali</Label>
              <Input id="parent_name" value={form.parent_name} onChange={(e) => update("parent_name", e.target.value)} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Jalur Beasiswa</CardTitle>
            <CardDescription>Opsional — hanya jika Anda mengajukan jalur prestasi.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <Label htmlFor="scholarship" className="text-base">Ajukan Jalur Beasiswa Prestasi</Label>
                <p className="text-sm text-muted-foreground">Memerlukan upload raport & sertifikat prestasi.</p>
              </div>
              <Switch
                id="scholarship"
                checked={form.is_scholarship_applied}
                onCheckedChange={(v) => update("is_scholarship_applied", v)}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Dokumen Pendukung</CardTitle>
            <CardDescription>Format PDF/JPG/PNG, maksimal 5MB per file.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3 rounded-lg bg-yellow-50 border border-yellow-200 p-4">
              <Checkbox
                id="physical"
                checked={form.physical_submission}
                onCheckedChange={(v) => update("physical_submission", Boolean(v))}
                className="mt-1"
              />
              <Label htmlFor="physical" className="text-sm leading-relaxed cursor-pointer">
                Saya kesulitan upload file dan akan membawa berkas fisik saat tes masuk.
                <span className="block text-xs text-muted-foreground mt-1">
                  Jika dicentang, upload menjadi opsional dan form tetap bisa dikirim.
                </span>
              </Label>
            </div>

            {DOC_TYPES.map((d) => {
              if (d.scholarshipOnly && !form.is_scholarship_applied) return null;
              const uploaded = uploadedDocs[d.key];
              return (
                <div key={d.key} className={`rounded-lg border p-4 ${docsDisabled ? "opacity-60" : ""}`}>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      {uploaded ? <FileCheck className="w-5 h-5 text-emerald-600" /> : <Upload className="w-5 h-5 text-muted-foreground" />}
                      <div>
                        <p className="font-medium">{d.label}{!docsDisabled && !d.scholarshipOnly ? " *" : ""}</p>
                        {uploaded && <p className="text-xs text-muted-foreground">Terunggah</p>}
                      </div>
                    </div>
                    <label>
                      <input
                        type="file"
                        className="hidden"
                        accept=".pdf,.jpg,.jpeg,.png"
                        disabled={docsDisabled || uploading === d.key}
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) handleUpload(d.key, f);
                          e.target.value = "";
                        }}
                      />
                      <Button asChild variant="outline" size="sm" disabled={docsDisabled || uploading === d.key}>
                        <span className="cursor-pointer">
                          {uploading === d.key ? "Mengunggah..." : uploaded ? "Ganti" : "Pilih File"}
                        </span>
                      </Button>
                    </label>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <div className="flex items-center justify-between gap-4 sticky bottom-4">
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            <Save className="w-3 h-3" /> Auto-saved
          </p>
          <Button size="lg" onClick={submit} disabled={submitting} className="shadow-lg">
            {submitting ? "Mengirim..." : "Kirim Formulir"}
          </Button>
        </div>
      </div>
    </main>
  );
};

export default FormulirSpmb;
