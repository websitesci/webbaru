import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

type Registration = {
  id: string;
  nama_anak: string;
  jenjang: string;
  program: string;
  no_hp: string;
  status: string;
  created_at: string;
  nama_ayah: string;
  nama_ibu: string;
  email: string | null;
};

const PendaftaranList = () => {
  const [data, setData] = useState<Registration[]>([]);
  const { toast } = useToast();

  const fetchData = async () => {
    const { data } = await supabase.from("registrations").select("*").order("created_at", { ascending: false });
    if (data) setData(data);
  };

  useEffect(() => { fetchData(); }, []);

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("registrations").update({ status }).eq("id", id);
    if (!error) {
      toast({ title: "Status diperbarui" });
      fetchData();
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-black text-foreground">Data Pendaftaran</h1>
      <div className="bg-background rounded-lg border border-border overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nama Anak</TableHead>
              <TableHead>Jenjang</TableHead>
              <TableHead>Program</TableHead>
              <TableHead>No. HP</TableHead>
              <TableHead>Orang Tua</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Tanggal</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="font-medium">{r.nama_anak}</TableCell>
                <TableCell>{r.jenjang}</TableCell>
                <TableCell>{r.program}</TableCell>
                <TableCell>{r.no_hp}</TableCell>
                <TableCell className="text-xs">{r.nama_ayah} / {r.nama_ibu}</TableCell>
                <TableCell>
                  <Select defaultValue={r.status} onValueChange={(v) => updateStatus(r.id, v)}>
                    <SelectTrigger className="w-32 h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="reviewed">Diperiksa</SelectItem>
                      <SelectItem value="accepted">Diterima</SelectItem>
                      <SelectItem value="rejected">Ditolak</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell className="text-sm">{new Date(r.created_at).toLocaleDateString("id-ID")}</TableCell>
              </TableRow>
            ))}
            {data.length === 0 && <TableRow><TableCell colSpan={7} className="text-center py-8 text-muted-foreground">Belum ada pendaftaran</TableCell></TableRow>}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default PendaftaranList;
