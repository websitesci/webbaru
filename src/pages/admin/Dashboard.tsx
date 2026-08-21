import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Users, Image, ClipboardList, MessageSquare } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const Dashboard = () => {
  const [stats, setStats] = useState({ posts: 0, teachers: 0, gallery: 0, registrations: 0, messages: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      const [posts, teachers, gallery, registrations, messages] = await Promise.all([
        supabase.from("blog_posts").select("id", { count: "exact", head: true }),
        supabase.from("teachers").select("id", { count: "exact", head: true }),
        supabase.from("gallery_images").select("id", { count: "exact", head: true }),
        supabase.from("registrations").select("id", { count: "exact", head: true }),
        supabase.from("contact_messages").select("id", { count: "exact", head: true }),
      ]);
      setStats({
        posts: posts.count ?? 0,
        teachers: teachers.count ?? 0,
        gallery: gallery.count ?? 0,
        registrations: registrations.count ?? 0,
        messages: messages.count ?? 0,
      });
    };
    fetchStats();
  }, []);

  const cards = [
    { label: "Berita", value: stats.posts, icon: FileText, color: "text-blue-600" },
    { label: "Guru", value: stats.teachers, icon: Users, color: "text-emerald-600" },
    { label: "Galeri", value: stats.gallery, icon: Image, color: "text-purple-600" },
    { label: "Pendaftaran", value: stats.registrations, icon: ClipboardList, color: "text-orange-600" },
    { label: "Pesan", value: stats.messages, icon: MessageSquare, color: "text-red-600" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-black text-foreground">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {cards.map((c) => (
          <Card key={c.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{c.label}</CardTitle>
              <c.icon className={`w-5 h-5 ${c.color}`} />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-black text-foreground">{c.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
