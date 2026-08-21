import { MapPin, Phone, Mail, Clock, ChevronRight, Instagram, Youtube, Linkedin, Music2 } from "lucide-react";
import { Link } from "react-router-dom";
import logoSci from "@/assets/logo-sci.png";

const Footer = () => {
  const quickLinks = [
  { label: "Beranda", href: "/" },
  { label: "Profile Sekolah", href: "/profile" },
  { label: "Galeri", href: "/galeri" },
  { label: "Berita & Wawasan", href: "/berita" },
  { label: "Profile Guru", href: "/profile-guru" }];


  const programLinks = [
  { label: "Madrasah Ibtidaiyah (MI)", href: "/mi" },
  { label: "Madrasah Tsanawiyah (MTs)", href: "/mts" },
  { label: "Madrasah Aliyah (MA)", href: "/ma" },
  { label: "Boarding School", href: "/boarding" },
  { label: "Ekstrakurikuler", href: "/ekstrakurikuler" }];


  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="space-y-6 lg:col-span-1">
            <div className="flex items-center gap-3">
              <img src={logoSci} alt="Logo SCI" className="w-10 h-10 rounded-xl object-contain" width={244} height={300} loading="lazy" />
              <div>
                <span className="font-black text-2xl tracking-tighter block">SCI BANDUNG</span>
                <p className="text-primary-foreground/50 text-[10px] font-bold uppercase tracking-[0.2em]">Sekolah Cinta Ilmu</p>
              </div>
            </div>
            <p className="text-primary-foreground/60 text-sm leading-relaxed font-medium">
              Mencetak generasi Qur'ani yang menguasai teknologi dan berakhlak mulia sejak dini hingga siap bersaing di era global.
            </p>
            <div className="flex gap-3">
              {[
              { icon: Instagram, href: "https://www.instagram.com/sekolah_cintailmu?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==", label: "Ikuti kami di Instagram" },
              { icon: Music2, href: "https://www.tiktok.com/@pesantren_cintailmu?is_from_webapp=1&sender_device=pc", label: "Ikuti kami di TikTok" },
              { icon: Youtube, href: "https://youtube.com/@sekolah_cintailmu?si=vo9WJKOPiGyAya4p", label: "Subscribe YouTube kami" }
              ].map((social, i) =>
              <a
                key={i}
                href={social.href}
                aria-label={social.label}
                className="w-10 h-10 rounded-xl bg-primary-foreground/10 border border-primary-foreground/10 flex items-center justify-center text-primary-foreground/60 hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all">
                
                  <social.icon className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <nav aria-label="Tautan cepat" className="space-y-6">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-primary-foreground/40">Tautan Cepat</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) =>
              <li key={link.label}>
                  <Link
                  to={link.href}
                  className="text-sm text-primary-foreground/70 hover:text-accent font-medium flex items-center gap-2 group transition-colors">
                  
                    <ChevronRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" aria-hidden="true" />
                    {link.label}
                  </Link>
                </li>
              )}
            </ul>
          </nav>

          {/* Program */}
          <nav aria-label="Program pendidikan" className="space-y-6">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-primary-foreground/40">Program Pendidikan</h3>
            <ul className="space-y-3">
              {programLinks.map((link) =>
              <li key={link.label}>
                  <Link
                  to={link.href}
                  className="text-sm text-primary-foreground/70 hover:text-accent font-medium flex items-center gap-2 group transition-colors">
                  
                    <ChevronRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" aria-hidden="true" />
                    {link.label}
                  </Link>
                </li>
              )}
            </ul>
          </nav>

          {/* Contact */}
          <div className="space-y-6">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-primary-foreground/40">Kontak Kami</h3>
            <address className="not-italic space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 text-accent shrink-0" aria-hidden="true" />
                <span className="text-sm text-primary-foreground/70 font-medium leading-relaxed">Jl. Raya Laswi No. 316, Kel. Wargamekar, Kec. Baleendah, Bandung 40375</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                <a href="tel:+6281234567890" className="text-sm text-primary-foreground/70 hover:text-accent font-medium transition-colors">0811-2332-316</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                <a href="mailto:info@scibandung.sch.id" className="text-sm text-primary-foreground/70 hover:text-accent font-medium transition-colors">sekolah@cintailmu.sch.id</a>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                <span className="text-sm text-primary-foreground/70 font-medium">Senin - Jum'at: 07.00 - 16.00</span>
              </div>
            </address>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/40 text-xs font-bold">© 2026 Sekolah Cinta Ilmu Bandung. Hak Cipta Dilindungi.</p>
          <div className="flex items-center gap-6 text-xs font-bold text-primary-foreground/40">
            <a href="#" className="hover:text-accent transition-colors">Kebijakan Privasi</a>
            <span className="text-primary-foreground/20" aria-hidden="true">|</span>
            <a href="#" className="hover:text-accent transition-colors">Syarat & Ketentuan</a>
          </div>
        </div>
      </div>
    </footer>);

};

export default Footer;
