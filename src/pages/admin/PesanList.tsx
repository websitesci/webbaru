import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Trash2, Mail, MailOpen } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type Message = {
  id: string;
  nama: string;
  email: string;
  subjek: string;
  pesan: string;
  status: string;
  created_at: string;
};

const PesanList = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchMessages = async () => {
    const { data } = await supabase.from("contact_messages").select("*").order("created_at", { ascending: false });
    if (data) setMessages(data);
  };

  useEffect(() => { fetchMessages(); }, []);

  const toggleRead = async (msg: Message) => {
    const newStatus = msg.status === "unread" ? "read" : "unread";
    await supabase.from("contact_messages").update({ status: newStatus }).eq("id", msg.id);
    fetchMessages();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus pesan ini?")) return;
    await supabase.from("contact_messages").delete().eq("id", id);
    toast({ title: "Pesan dihapus" });
    fetchMessages();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-black text-foreground">Pesan Kontak</h1>
      <div className="bg-background rounded-lg border border-border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nama</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Subjek</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Tanggal</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {messages.map((msg) => (
              <>
                <TableRow key={msg.id} className="cursor-pointer" onClick={() => setExpanded(expanded === msg.id ? null : msg.id)}>
                  <TableCell className="font-medium">{msg.nama}</TableCell>
                  <TableCell className="text-sm">{msg.email}</TableCell>
                  <TableCell>{msg.subjek}</TableCell>
                  <TableCell>
                    <Badge variant={msg.status === "unread" ? "destructive" : "secondary"}>
                      {msg.status === "unread" ? "Belum Dibaca" : "Sudah Dibaca"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm">{new Date(msg.created_at).toLocaleDateString("id-ID")}</TableCell>
                  <TableCell className="text-right space-x-2" onClick={(e) => e.stopPropagation()}>
                    <Button variant="ghost" size="icon" onClick={() => toggleRead(msg)}>
                      {msg.status === "unread" ? <MailOpen className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(msg.id)}>
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  </TableCell>
                </TableRow>
                {expanded === msg.id && (
                  <TableRow key={`${msg.id}-detail`}>
                    <TableCell colSpan={6} className="bg-muted/50 p-6">
                      <p className="text-sm whitespace-pre-wrap">{msg.pesan}</p>
                    </TableCell>
                  </TableRow>
                )}
              </>
            ))}
            {messages.length === 0 && <TableRow><TableCell colSpan={6} className="text-center py-8 text-muted-foreground">Belum ada pesan</TableCell></TableRow>}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default PesanList;
