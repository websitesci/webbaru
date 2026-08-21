import { Link } from "react-router-dom";
import { CheckCircle, MessageCircle, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

const TerimaKasih = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-20 bg-gradient-to-br from-emerald-50 via-background to-yellow-50 min-h-[80vh] flex items-center">
        <div className="container mx-auto px-6 max-w-2xl text-center">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-primary flex items-center justify-center shadow-xl">
            <CheckCircle className="w-12 h-12 text-primary-foreground" />
          </div>
          <h1 className="text-4xl lg:text-5xl font-black text-foreground tracking-tight mb-4">
            Pendaftaran Awal Berhasil!
          </h1>
          <p className="text-lg text-muted-foreground font-medium mb-8 max-w-lg mx-auto leading-relaxed">
            Silakan cek <span className="text-foreground font-bold">WhatsApp Anda</span> untuk langkah selanjutnya dan tautan pembayaran formulir.
          </p>

          <div className="bg-card border border-border rounded-2xl p-6 mb-8 text-left space-y-3 shadow-sm">
            <h2 className="font-black text-sm uppercase tracking-widest text-muted-foreground mb-2">Langkah Berikutnya</h2>
            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-black flex items-center justify-center shrink-0 mt-0.5">1</span>
              <p className="text-sm text-foreground">Cek pesan WhatsApp masuk dari nomor resmi PPDB SCI.</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-black flex items-center justify-center shrink-0 mt-0.5">2</span>
              <p className="text-sm text-foreground">Lakukan pembayaran formulir melalui tautan yang dikirim.</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-black flex items-center justify-center shrink-0 mt-0.5">3</span>
              <p className="text-sm text-foreground">Setelah pembayaran terverifikasi, login di halaman SPMB untuk mengisi formulir lengkap.</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button asChild variant="outline" size="lg">
              <Link to="/"><Home className="w-4 h-4 mr-1" /> Kembali ke Beranda</Link>
            </Button>
            <Button asChild size="lg">
              <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-4 h-4 mr-1" /> Hubungi Admin
              </a>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TerimaKasih;
