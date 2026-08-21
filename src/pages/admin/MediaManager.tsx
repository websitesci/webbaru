import { useEffect, useState, useRef, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Upload, Trash2, Loader2, Copy, Search, FolderOpen, Image as ImageIcon, File, Eye, CheckCircle2, Info } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type StorageFile = {
  name: string;
  id: string;
  created_at: string;
  metadata: {
    size: number;
    mimetype: string;
  } | null;
};

const SIZE_RECOMMENDATIONS = [
  { label: "Hero / Banner", size: "1920×1080 px", maxKb: "300 KB", desc: "Gambar utama halaman, slider", format: "WebP / AVIF" },
  { label: "Thumbnail / Card", size: "640×480 px", maxKb: "100 KB", desc: "Gambar berita, galeri, ekskul", format: "WebP" },
  { label: "Foto Profil / Avatar", size: "400×400 px", maxKb: "80 KB", desc: "Foto guru, testimoni", format: "WebP" },
  { label: "Logo / Ikon", size: "200×200 px", maxKb: "50 KB", desc: "Logo universitas, badge", format: "SVG / WebP" },
  { label: "OG / Social Share", size: "1200×630 px", maxKb: "200 KB", desc: "Preview saat dibagikan ke sosmed", format: "WebP / AVIF" },
  { label: "Favicon", size: "32×32 / 180×180 px", maxKb: "15 KB", desc: "Ikon tab browser", format: "ICO / SVG" },
];

const FORMAT_INFO = [
  { format: "WebP", desc: "Format modern, ukuran kecil dengan kualitas tinggi. Ideal untuk foto dan gambar umum di web.", support: "Semua browser modern", useCase: "Foto, thumbnail, banner, galeri" },
  { format: "AVIF", desc: "Kompresi terbaik, ukuran 30-50% lebih kecil dari WebP. Cocok untuk gambar besar.", support: "Chrome, Firefox, Safari 16+", useCase: "Hero image, banner besar, galeri HD" },
  { format: "SVG", desc: "Vektor, tidak pecah saat diperbesar. Ukuran sangat kecil untuk grafis sederhana.", support: "Semua browser", useCase: "Logo, ikon, ilustrasi, favicon" },
  { format: "ICO", desc: "Format khusus favicon browser. Bisa mengandung beberapa ukuran dalam satu file.", support: "Semua browser", useCase: "Favicon (ikon tab browser)" },
  { format: "Lottie (JSON)", desc: "Animasi ringan berbasis vektor. Ukuran jauh lebih kecil dari GIF/video.", support: "Perlu library (lottie-web)", useCase: "Animasi loading, ilustrasi interaktif, ikon animasi" },
];

const FOLDERS = [
  { value: "blog", label: "Blog & Berita" },
  { value: "gallery", label: "Galeri" },
  { value: "teachers", label: "Guru & Staff" },
  { value: "testimoni", label: "Testimoni" },
  { value: "ekskul", label: "Ekstrakurikuler" },
  { value: "logo", label: "Logo & Ikon" },
  { value: "fasilitas", label: "Fasilitas" },
  { value: "general", label: "Umum" },
];

const ACCEPTED_TYPES = "image/*,.pdf,.svg,.webp,.avif,.ico,.json,.lottie";

const formatBytes = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const isImage = (name: string) => /\.(jpg|jpeg|png|gif|webp|svg|avif|ico)$/i.test(name);

const MediaManager = () => {
  const [files, setFiles] = useState<StorageFile[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [folder, setFolder] = useState("blog");
  const [search, setSearch] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const dropRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const fetchFiles = async () => {
    setLoading(true);
    const { data, error } = await supabase.storage.from("media").list(folder, {
      limit: 200,
      sortBy: { column: "created_at", order: "desc" },
    });
    if (data) {
      setFiles(data.filter((f) => f.name !== ".emptyFolderPlaceholder") as StorageFile[]);
    }
    if (error) {
      toast({ title: "Gagal memuat file", variant: "destructive" });
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchFiles();
  }, [folder]);

  const getPublicUrl = (fileName: string) => {
    const { data } = supabase.storage.from("media").getPublicUrl(`${folder}/${fileName}`);
    return data.publicUrl;
  };

  const uploadFiles = async (fileList: FileList | File[]) => {
    const filesToUpload = Array.from(fileList);
    if (!filesToUpload.length) return;

    setUploading(true);
    let successCount = 0;

    for (const file of filesToUpload) {
      if (file.size > 5 * 1024 * 1024) {
        toast({ title: `${file.name} melebihi 5MB, dilewati`, variant: "destructive" });
        continue;
      }
      const ext = file.name.split(".").pop();
      const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const path = `${folder}/${safeName}`;

      const { error } = await supabase.storage.from("media").upload(path, file);
      if (!error) successCount++;
      else toast({ title: `Gagal upload ${file.name}`, variant: "destructive" });
    }

    if (successCount > 0) {
      toast({ title: `${successCount} file berhasil diupload` });
      fetchFiles();
    }
    setUploading(false);
    if (fileRef.current) fileRef.current.value = "";
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) uploadFiles(e.target.files);
  };

  // Drag & Drop handlers
  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (dropRef.current && !dropRef.current.contains(e.relatedTarget as Node)) {
      setIsDragging(false);
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files?.length) {
      uploadFiles(e.dataTransfer.files);
    }
  }, [folder]);

  const handleDelete = async (fileName: string) => {
    if (!confirm(`Yakin hapus file "${fileName}"?`)) return;
    const { error } = await supabase.storage.from("media").remove([`${folder}/${fileName}`]);
    if (!error) {
      toast({ title: "File dihapus" });
      fetchFiles();
    } else {
      toast({ title: "Gagal menghapus file", variant: "destructive" });
    }
  };

  const handleCopyUrl = (fileName: string) => {
    const url = getPublicUrl(fileName);
    navigator.clipboard.writeText(url);
    setCopied(fileName);
    toast({ title: "URL disalin ke clipboard" });
    setTimeout(() => setCopied(null), 2000);
  };

  const filteredFiles = files.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-2xl font-black text-foreground">Kelola Media</h1>
        <Button onClick={() => fileRef.current?.click()} disabled={uploading}>
          {uploading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Upload className="w-4 h-4 mr-2" />}
          Upload File
        </Button>
        <input ref={fileRef} type="file" accept={ACCEPTED_TYPES} multiple className="hidden" onChange={handleUpload} />
      </div>

      <Tabs defaultValue="files">
        <TabsList>
          <TabsTrigger value="files">File Manager</TabsTrigger>
          <TabsTrigger value="guide">Panduan Format & Ukuran</TabsTrigger>
        </TabsList>

        {/* Guide Tab */}
        <TabsContent value="guide" className="space-y-4">
          <Card>
            <CardContent className="p-4">
              <h3 className="font-bold text-sm mb-3 text-foreground flex items-center gap-2">
                <Info className="w-4 h-4" /> Rekomendasi Ukuran File
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {SIZE_RECOMMENDATIONS.map((r) => (
                  <div key={r.label} className="flex flex-col gap-1 p-3 rounded-md bg-muted/50 border border-border">
                    <p className="text-sm font-semibold text-foreground">{r.label}</p>
                    <p className="text-xs text-muted-foreground">{r.size} · Maks {r.maxKb}</p>
                    <p className="text-xs text-muted-foreground">{r.desc}</p>
                    <Badge variant="secondary" className="w-fit text-xs mt-1">{r.format}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <h3 className="font-bold text-sm mb-3 text-foreground flex items-center gap-2">
                <ImageIcon className="w-4 h-4" /> Panduan Format File
              </h3>
              <div className="space-y-3">
                {FORMAT_INFO.map((f) => (
                  <div key={f.format} className="p-3 rounded-md bg-muted/50 border border-border">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className="font-mono text-xs">{f.format}</Badge>
                      <span className="text-xs text-muted-foreground">— {f.support}</span>
                    </div>
                    <p className="text-sm text-foreground">{f.desc}</p>
                    <p className="text-xs text-muted-foreground mt-1">✅ Cocok untuk: {f.useCase}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Files Tab */}
        <TabsContent value="files" className="space-y-4">
          {/* Drag & Drop Zone */}
          <div
            ref={dropRef}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors cursor-pointer ${
              isDragging
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/50 hover:bg-muted/30"
            }`}
            onClick={() => fileRef.current?.click()}
          >
            {uploading ? (
              <div className="flex flex-col items-center gap-2">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
                <p className="text-sm text-muted-foreground">Mengupload file...</p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <Upload className={`w-8 h-8 ${isDragging ? "text-primary" : "text-muted-foreground"}`} />
                <p className="text-sm font-medium text-foreground">
                  {isDragging ? "Lepaskan file di sini" : "Seret & lepas file di sini, atau klik untuk memilih"}
                </p>
                <p className="text-xs text-muted-foreground">
                  Maks 5MB per file · JPG, PNG, WebP, AVIF, SVG, ICO, PDF, Lottie JSON
                </p>
              </div>
            )}
          </div>

          {/* Filters */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2">
              <FolderOpen className="w-4 h-4 text-muted-foreground" />
              <Select value={folder} onValueChange={setFolder}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {FOLDERS.map((f) => (
                    <SelectItem key={f.value} value={f.value}>{f.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Cari file..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Badge variant="secondary">{filteredFiles.length} file</Badge>
          </div>

          {/* File Grid */}
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : filteredFiles.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <File className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Belum ada file di folder "{FOLDERS.find(f => f.value === folder)?.label}"</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {filteredFiles.map((file) => {
                const url = getPublicUrl(file.name);
                const fileIsImage = isImage(file.name);

                return (
                  <Card key={file.id || file.name} className="group overflow-hidden">
                    <div
                      className="aspect-square bg-muted flex items-center justify-center relative cursor-pointer overflow-hidden"
                      onClick={() => fileIsImage && setPreviewUrl(url)}
                    >
                      {fileIsImage ? (
                        <img src={url} alt={file.name} className="w-full h-full object-cover" loading="lazy" />
                      ) : (
                        <File className="w-10 h-10 text-muted-foreground" />
                      )}
                      {fileIsImage && (
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Eye className="w-6 h-6 text-white" />
                        </div>
                      )}
                    </div>
                    <CardContent className="p-2 space-y-1">
                      <p className="text-xs font-medium truncate text-foreground" title={file.name}>{file.name}</p>
                      {file.metadata?.size && (
                        <p className="text-xs text-muted-foreground">{formatBytes(file.metadata.size)}</p>
                      )}
                      <div className="flex gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7"
                          onClick={() => handleCopyUrl(file.name)}
                          title="Salin URL"
                        >
                          {copied === file.name ? <CheckCircle2 className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7"
                          onClick={() => handleDelete(file.name)}
                          title="Hapus"
                        >
                          <Trash2 className="w-3.5 h-3.5 text-destructive" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Preview Dialog */}
      <Dialog open={!!previewUrl} onOpenChange={() => setPreviewUrl(null)}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Preview Gambar</DialogTitle>
          </DialogHeader>
          {previewUrl && <img src={previewUrl} alt="Preview" className="w-full rounded-lg" />}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MediaManager;
