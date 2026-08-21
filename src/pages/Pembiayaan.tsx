import { Link } from "react-router-dom";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Calendar, Wallet, Info, CreditCard, GraduationCap } from "lucide-react";

const fmt = (n: number) => `Rp ${n.toLocaleString("id-ID")}`;

const miItems = [
  { label: "Pendaftaran", value: 500000 },
  { label: "SPP", value: 600000 },
  { label: "Seragam", value: 1200000 },
  { label: "Kegiatan", value: 2000000 },
  { label: "Infaq Pembangunan", value: 10000000 },
];
const miTotal = miItems.reduce((a, b) => a + b.value, 0);

const mtsItems = [
  { label: "Pendaftaran", fd: 500000, bo: 500000 },
  { label: "SPP", fd: 600000, bo: 1700000 },
  { label: "Seragam", fd: 1200000, bo: 1200000 },
  { label: "Kegiatan", fd: 3000000, bo: 3000000 },
  { label: "Infaq Pembangunan", fd: 10000000, bo: 10000000 },
  { label: "Infaq Boarding", fd: null as number | null, bo: 1750000 },
];
const mtsTotalFD = 15300000;
const mtsTotalBO = 18150000;

const maItems = [
  { label: "Pendaftaran", fd: 500000, bo: 500000 },
  { label: "SPP", fd: 600000, bo: 1700000 },
  { label: "Seragam", fd: 1500000, bo: 1500000 },
  { label: "Kegiatan", fd: 3500000, bo: 3500000 },
  { label: "Infaq Pembangunan", fd: 10000000, bo: 10000000 },
  { label: "Infaq Boarding", fd: null as number | null, bo: 1750000 },
];
const maTotalFD = 16100000;
const maTotalBO = 18950000;

const discountSchedule = [
  { date: "31 Januari 2026", disc: 4000000 },
  { date: "16 Maret 2026", disc: 3000000 },
  { date: "31 Mei 2026", disc: 2000000 },
  { date: "15 Juni 2026", disc: 1000000 },
];

const additionalDiscounts = [
  { label: "Alumni MTs SCI Gelombang I", value: "Rp 10.000.000" },
  { label: "Alumni MTs SCI di luar Gelombang I", value: "Rp 1.000.000" },
  { label: "Anak Guru/Staf (Sekolah Formal)", value: "Rp 1.000.000" },
  { label: "Anak Dokter/Perawat/POLRI/TNI", value: "Rp 1.000.000" },
  { label: "Saudara 1 Kartu Keluarga", value: "Rp 1.000.000" },
  { label: "Anak Yatim/Kurang Mampu", value: "By Survey" },
];

const gelombang = [
  { name: "Gelombang 1", date: "15 Sep 2025 – 21 Nov 2025" },
  { name: "Gelombang 2", date: "01 Des 2025 – 01 Jan 2026" },
  { name: "Gelombang 3", date: "12 Jan 2026 – 10 Apr 2026" },
  { name: "Gelombang 4", date: "20 Apr 2026 – 15 Mei 2026" },
];

const Pembiayaan = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24">
        {/* Hero */}
        <section className="bg-gradient-to-br from-primary via-primary to-primary/80 text-primary-foreground py-16 md:py-24">
          <div className="container mx-auto px-6">
            <Badge className="bg-accent text-accent-foreground mb-4 font-bold">Tahun Pelajaran 2026/2027</Badge>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4">Pembiayaan</h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-3xl font-medium">
              Rincian biaya pendidikan jenjang MI, MTs, dan MA Sekolah Cinta Ilmu Bandung — transparan, terstruktur, dan tersedia berbagai opsi keringanan.
            </p>
          </div>
        </section>

        {/* Gelombang Pendaftaran */}
        <section className="py-12 md:py-16 bg-secondary">
          <div className="container mx-auto px-6">
            <div className="flex items-center gap-3 mb-6">
              <Calendar className="w-6 h-6 text-primary" aria-hidden="true" />
              <h2 className="text-2xl md:text-3xl font-black tracking-tight text-foreground">Gelombang Pendaftaran</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {gelombang.map((g) => (
                <Card key={g.name} className="border-2">
                  <CardContent className="p-5">
                    <div className="text-xs font-bold text-primary uppercase tracking-wider mb-2">{g.name}</div>
                    <div className="text-sm font-semibold text-foreground">{g.date}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* MI */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="flex items-center gap-3 mb-2">
              <GraduationCap className="w-7 h-7 text-primary" aria-hidden="true" />
              <h2 className="text-3xl md:text-4xl font-black tracking-tight text-foreground">MI Sekolah Cinta Ilmu</h2>
            </div>
            <p className="text-muted-foreground mb-8 font-medium">Biaya Pendidikan Reguler — Full Day School</p>

            <Card className="border-2 overflow-hidden">
              <CardHeader className="bg-primary text-primary-foreground">
                <CardTitle className="text-xl">Rincian Biaya Masuk Siswa</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-16">No</TableHead>
                      <TableHead>Komponen</TableHead>
                      <TableHead className="text-right">Nominal</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {miItems.map((it, i) => (
                      <TableRow key={it.label}>
                        <TableCell>{i + 1}</TableCell>
                        <TableCell className="font-medium">{it.label}</TableCell>
                        <TableCell className="text-right font-semibold">{fmt(it.value)}</TableCell>
                      </TableRow>
                    ))}
                    <TableRow className="bg-accent/10">
                      <TableCell />
                      <TableCell className="font-black text-primary">Total Biaya Masuk</TableCell>
                      <TableCell className="text-right font-black text-primary">{fmt(miTotal)}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <div className="mt-6 grid md:grid-cols-2 gap-4">
              <Card className="bg-secondary border-2">
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <CreditCard className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="font-bold mb-1 text-foreground">Opsi Cicilan</h3>
                      <p className="text-sm text-muted-foreground">Tersedia pembayaran cicilan selama 10 bulan. Diskon tambahan tidak berlaku jika mengambil opsi cicilan.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-secondary border-2">
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="font-bold mb-1 text-foreground">Catatan SPP & Kegiatan</h3>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• SPP naik Rp 100.000 di kelas 4</li>
                        <li>• Uang Kegiatan kelas 5: Rp 2.200.000</li>
                        <li>• Uang Kegiatan kelas 6: Rp 2.500.000</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* MTs */}
        <section className="py-16 md:py-20 bg-secondary/40">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="flex items-center gap-3 mb-2">
              <GraduationCap className="w-7 h-7 text-primary" aria-hidden="true" />
              <h2 className="text-3xl md:text-4xl font-black tracking-tight text-foreground">MTs Sekolah Cinta Ilmu</h2>
            </div>
            <p className="text-muted-foreground mb-8 font-medium">Full Day & Boarding School</p>

            <Card className="border-2 overflow-hidden">
              <CardHeader className="bg-primary text-primary-foreground">
                <CardTitle className="text-xl">Rincian Biaya SPMB</CardTitle>
              </CardHeader>
              <CardContent className="p-0 overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-16">No</TableHead>
                      <TableHead>Komponen</TableHead>
                      <TableHead className="text-right">Full Day</TableHead>
                      <TableHead className="text-right">Boarding</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mtsItems.map((it, i) => (
                      <TableRow key={it.label}>
                        <TableCell>{i + 1}</TableCell>
                        <TableCell className="font-medium">{it.label}</TableCell>
                        <TableCell className="text-right">{it.fd === null ? "—" : fmt(it.fd)}</TableCell>
                        <TableCell className="text-right">{fmt(it.bo)}</TableCell>
                      </TableRow>
                    ))}
                    <TableRow className="bg-accent/10">
                      <TableCell />
                      <TableCell className="font-black text-primary">Total Biaya Masuk</TableCell>
                      <TableCell className="text-right font-black text-primary">{fmt(mtsTotalFD)}</TableCell>
                      <TableCell className="text-right font-black text-primary">{fmt(mtsTotalBO)}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Discount table */}
            <Card className="mt-6 border-2 overflow-hidden">
              <CardHeader className="bg-accent text-accent-foreground">
                <CardTitle className="text-lg">Diskon Pelunasan SPMB</CardTitle>
              </CardHeader>
              <CardContent className="p-0 overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Lunas Maks.</TableHead>
                      <TableHead className="text-right">Diskon Infaq</TableHead>
                      <TableHead className="text-right">Total Full Day</TableHead>
                      <TableHead className="text-right">Total Boarding</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {discountSchedule.map((d) => (
                      <TableRow key={d.date}>
                        <TableCell className="font-medium">{d.date}</TableCell>
                        <TableCell className="text-right text-primary font-semibold">−{fmt(d.disc)}</TableCell>
                        <TableCell className="text-right">{fmt(mtsTotalFD - d.disc)}</TableCell>
                        <TableCell className="text-right">{fmt(mtsTotalBO - d.disc)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <div className="mt-6 p-5 rounded-xl bg-background border-2 border-border">
              <p className="text-sm font-medium text-foreground">
                <span className="font-bold">Nomor Rekening:</span> Bank Mandiri 1300016699004 a/n Yayasan Nurul Falah
              </p>
            </div>
          </div>
        </section>

        {/* MA */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="flex items-center gap-3 mb-2">
              <GraduationCap className="w-7 h-7 text-primary" aria-hidden="true" />
              <h2 className="text-3xl md:text-4xl font-black tracking-tight text-foreground">MA Sekolah Cinta Ilmu</h2>
            </div>
            <p className="text-muted-foreground mb-8 font-medium">Full Day & Boarding School</p>

            <Card className="border-2 overflow-hidden">
              <CardHeader className="bg-primary text-primary-foreground">
                <CardTitle className="text-xl">Rincian Biaya SPMB</CardTitle>
              </CardHeader>
              <CardContent className="p-0 overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-16">No</TableHead>
                      <TableHead>Komponen</TableHead>
                      <TableHead className="text-right">Full Day</TableHead>
                      <TableHead className="text-right">Boarding</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {maItems.map((it, i) => (
                      <TableRow key={it.label}>
                        <TableCell>{i + 1}</TableCell>
                        <TableCell className="font-medium">{it.label}</TableCell>
                        <TableCell className="text-right">{it.fd === null ? "—" : fmt(it.fd)}</TableCell>
                        <TableCell className="text-right">{fmt(it.bo)}</TableCell>
                      </TableRow>
                    ))}
                    <TableRow className="bg-accent/10">
                      <TableCell />
                      <TableCell className="font-black text-primary">Total Biaya SPMB</TableCell>
                      <TableCell className="text-right font-black text-primary">{fmt(maTotalFD)}</TableCell>
                      <TableCell className="text-right font-black text-primary">{fmt(maTotalBO)}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Discount schedule */}
            <Card className="mt-6 border-2 overflow-hidden">
              <CardHeader className="bg-accent text-accent-foreground">
                <CardTitle className="text-lg">Diskon Pelunasan SPMB</CardTitle>
              </CardHeader>
              <CardContent className="p-0 overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Lunas Maks.</TableHead>
                      <TableHead className="text-right">Diskon Infaq</TableHead>
                      <TableHead className="text-right">Total Full Day</TableHead>
                      <TableHead className="text-right">Total Boarding</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {discountSchedule.map((d) => (
                      <TableRow key={d.date}>
                        <TableCell className="font-medium">{d.date}</TableCell>
                        <TableCell className="text-right text-primary font-semibold">−{fmt(d.disc)}</TableCell>
                        <TableCell className="text-right">{fmt(maTotalFD - d.disc)}</TableCell>
                        <TableCell className="text-right">{fmt(maTotalBO - d.disc)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Additional discounts */}
            <div className="mt-6 grid md:grid-cols-2 gap-6">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Wallet className="w-5 h-5 text-primary" aria-hidden="true" />
                    Diskon Tambahan
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {additionalDiscounts.map((d) => (
                      <li key={d.label} className="flex items-start justify-between gap-3 text-sm">
                        <span className="flex items-start gap-2 text-foreground">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                          {d.label}
                        </span>
                        <span className="font-bold text-primary whitespace-nowrap">{d.value}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Info className="w-5 h-5 text-primary" aria-hidden="true" />
                    Biaya Kegiatan Tahun Berikutnya
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm">
                    <li className="flex items-center justify-between">
                      <span className="text-foreground">Biaya Kegiatan Tahun Ke-2</span>
                      <span className="font-bold text-primary">Rp 3.500.000</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="text-foreground">Biaya Kegiatan Tahun Ke-3</span>
                      <span className="font-bold text-primary">Rp 4.000.000</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="mt-6 p-5 rounded-xl bg-secondary border-2 border-border">
              <p className="text-sm font-medium text-foreground">
                <span className="font-bold">Nomor Rekening:</span> Bank Mandiri 1300031631602 a/n Yayasan Nurul Falah Cikawung
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
          <div className="container mx-auto px-6 text-center max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-black mb-4">Siap Bergabung dengan SCI?</h2>
            <p className="text-primary-foreground/80 mb-8 font-medium">
              Daftarkan putra-putri Anda sekarang dan manfaatkan diskon pelunasan awal untuk SPMB 2026/2027.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/daftar" className="px-8 py-3 bg-accent text-accent-foreground font-bold rounded-xl hover:opacity-90 transition-all shadow-lg">
                Daftar Sekarang
              </Link>
              <Link to="/kontak" className="px-8 py-3 bg-primary-foreground/10 border-2 border-primary-foreground/20 text-primary-foreground font-bold rounded-xl hover:bg-primary-foreground/20 transition-all">
                Hubungi Kami
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Pembiayaan;
