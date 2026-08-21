import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Trash2, GripVertical } from "lucide-react";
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
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

type Post = {
  id: string;
  title: string;
  slug: string;
  status: string;
  created_at: string;
  published_at: string | null;
  sort_order: number | null;
};

const STATUS_CONFIG: Record<string, { label: string; variant: "default" | "secondary" | "outline" }> = {
  draft: { label: "Draft", variant: "secondary" },
  review: { label: "Review", variant: "outline" },
  published: { label: "Terbit", variant: "default" },
};

const STATUS_FLOW_ADMIN = ["draft", "review", "published"];
const STATUS_FLOW_EDITOR = ["draft", "review"]; // editor cannot publish

const SortableRow = ({ post, onDelete, onToggleStatus, isAdmin }: { post: Post; onDelete: (id: string) => void; onToggleStatus: (post: Post) => void; isAdmin: boolean }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: post.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const config = STATUS_CONFIG[post.status] || STATUS_CONFIG.draft;

  return (
    <TableRow ref={setNodeRef} style={style}>
      <TableCell className="w-10">
        {isAdmin && (
          <button {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing p-1 text-muted-foreground hover:text-foreground">
            <GripVertical className="w-4 h-4" />
          </button>
        )}
      </TableCell>
      <TableCell className="font-medium">{post.title}</TableCell>
      <TableCell className="text-muted-foreground text-xs">{post.slug}</TableCell>
      <TableCell>
        <button onClick={() => onToggleStatus(post)}>
          <Badge variant={config.variant} className="cursor-pointer hover:opacity-80">
            {config.label}
          </Badge>
        </button>
      </TableCell>
      <TableCell className="text-sm">{new Date(post.created_at).toLocaleDateString("id-ID")}</TableCell>
      <TableCell className="text-right space-x-2">
        <Button variant="ghost" size="icon" asChild>
          <Link to={`/pengelola/berita/${post.id}`}><Edit className="w-4 h-4" /></Link>
        </Button>
        {isAdmin && (
          <Button variant="ghost" size="icon" onClick={() => onDelete(post.id)}>
            <Trash2 className="w-4 h-4 text-destructive" />
          </Button>
        )}
      </TableCell>
    </TableRow>
  );
};

const BeritaList = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const { toast } = useToast();
  const { isAdmin } = useAuth();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const fetchPosts = async () => {
    const { data } = await supabase
      .from("blog_posts")
      .select("id, title, slug, status, created_at, published_at, sort_order")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (data) setPosts(data);
  };

  useEffect(() => { fetchPosts(); }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Yakin ingin menghapus artikel ini?")) return;
    const { error } = await supabase.from("blog_posts").delete().eq("id", id);
    if (!error) {
      toast({ title: "Artikel dihapus" });
      fetchPosts();
    }
  };

  const handleToggleStatus = async (post: Post) => {
    const flow = isAdmin ? STATUS_FLOW_ADMIN : STATUS_FLOW_EDITOR;
    const currentIndex = flow.indexOf(post.status);
    const nextIndex = (currentIndex + 1) % flow.length;
    const newStatus = flow[nextIndex];

    const updates: Record<string, unknown> = {
      status: newStatus,
      updated_at: new Date().toISOString(),
    };
    if (newStatus === "published") updates.published_at = new Date().toISOString();

    const { error } = await supabase.from("blog_posts").update(updates).eq("id", post.id);
    if (!error) {
      const label = STATUS_CONFIG[newStatus]?.label || newStatus;
      toast({ title: `Status diubah ke "${label}"` });
      fetchPosts();
    }
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = posts.findIndex((p) => p.id === active.id);
    const newIndex = posts.findIndex((p) => p.id === over.id);
    const reordered = arrayMove(posts, oldIndex, newIndex);
    setPosts(reordered);

    const updates = reordered.map((post, i) => ({ id: post.id, sort_order: i }));
    for (const u of updates) {
      await supabase.from("blog_posts").update({ sort_order: u.sort_order }).eq("id", u.id);
    }
    toast({ title: "Urutan artikel diperbarui" });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black text-foreground">Kelola Berita</h1>
        <Button asChild>
          <Link to="/pengelola/berita/baru"><Plus className="w-4 h-4 mr-2" />Tulis Artikel</Link>
        </Button>
      </div>
      <p className="text-xs text-muted-foreground">
        Klik badge status untuk mengubah: Draft → Review → {isAdmin ? "Terbit → Draft" : "Draft"}.
        {isAdmin && " Seret baris untuk mengatur urutan tampil."}
      </p>
      <div className="bg-background rounded-lg border border-border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-10"></TableHead>
              <TableHead>Judul</TableHead>
              <TableHead>Slug</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Tanggal</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={posts.map((p) => p.id)} strategy={verticalListSortingStrategy}>
              <TableBody>
                {posts.map((post) => (
                  <SortableRow key={post.id} post={post} onDelete={handleDelete} onToggleStatus={handleToggleStatus} isAdmin={isAdmin} />
                ))}
                {posts.length === 0 && (
                  <TableRow><TableCell colSpan={6} className="text-center py-8 text-muted-foreground">Belum ada artikel</TableCell></TableRow>
                )}
              </TableBody>
            </SortableContext>
          </DndContext>
        </Table>
      </div>
    </div>
  );
};

export default BeritaList;
