import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import logoSci from "@/assets/logo-sci.png";

const menuItems = [
  {
    label: "Profile",
    children: [
      { label: "Tentang SCI", href: "/profile" },
      { label: "Filosofi", href: "/filosofi" },
      { label: "Profile Guru", href: "/profile-guru" },
    ],
  },
  {
    label: "Sekolah",
    children: [
      { label: "Madrasah Ibtidaiyah (MI)", href: "/mi" },
      { label: "Madrasah Tsanawiyah (MTs)", href: "/mts" },
      { label: "Madrasah Aliyah (MA)", href: "/ma" },
      { label: "Boarding School", href: "/boarding" },
    ],
  },
  {
    label: "Informasi",
    children: [
      { label: "Berita", href: "/berita" },
      { label: "Ekstrakurikuler", href: "/ekstrakurikuler" },
      { label: "Aplikasi", href: "/aplikasi" },
      { label: "Pembiayaan", href: "/pembiayaan" },
      { label: "Karir", href: "/karir" },
    ],
  },
  { label: "Galeri", href: "/galeri" },
  { label: "Kontak", href: "/kontak" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all bg-background/95 backdrop-blur-md border-b border-border shadow-sm" aria-label="Navigasi utama">
      <div className="container mx-auto px-6 flex items-center justify-between h-20" ref={dropdownRef}>
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3" aria-label="Sekolah Cinta Ilmu - Beranda">
          <img src={logoSci} alt="" className="w-10 h-10 object-contain" width={40} height={40} aria-hidden="true" />
          <span className="font-black text-xl tracking-tight text-foreground">
            Sekolah Cinta Ilmu
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-1">
          {menuItems.map((item) =>
            item.children ? (
              <div key={item.label} className="relative">
                <button
                  onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                  aria-expanded={openDropdown === item.label}
                  aria-haspopup="true"
                  className="flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-bold transition-all text-muted-foreground hover:text-foreground hover:bg-secondary"
                >
                  {item.label}
                  <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === item.label ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
                {openDropdown === item.label && (
                  <div className="absolute top-full right-0 mt-2 w-64 bg-background rounded-2xl border border-border shadow-xl py-2 animate-fade-in-up" role="menu">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        to={child.href}
                        role="menuitem"
                        className="block px-6 py-3 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                to={item.href!}
                className="px-4 py-2 rounded-xl text-sm font-bold transition-all text-muted-foreground hover:text-foreground hover:bg-secondary"
              >
                {item.label}
              </Link>
            )
          )}
          <Link
            to="/daftar"
            className="ml-4 px-6 py-2.5 bg-primary text-primary-foreground font-bold text-sm rounded-xl hover:opacity-90 transition-all shadow-sm"
          >
            Daftar Sekarang
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-xl text-foreground"
          aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          {mobileOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div id="mobile-menu" className="lg:hidden bg-background border-t border-border shadow-xl" role="navigation" aria-label="Menu mobile">
          <div className="container mx-auto px-6 py-4 space-y-1">
            {menuItems.map((item) =>
              item.children ? (
                <div key={item.label}>
                  <button
                    onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                    aria-expanded={openDropdown === item.label}
                    className="w-full flex items-center justify-between px-4 py-3 text-sm font-bold text-foreground rounded-xl hover:bg-secondary"
                  >
                    {item.label}
                    <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === item.label ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>
                  {openDropdown === item.label && (
                    <div className="pl-4 space-y-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          to={child.href}
                          className="block px-4 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary rounded-xl"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  to={item.href!}
                  className="block px-4 py-3 text-sm font-bold text-foreground rounded-xl hover:bg-secondary"
                >
                  {item.label}
                </Link>
              )
            )}
            <Link
              to="/daftar"
              className="block text-center px-6 py-3 bg-primary text-primary-foreground font-bold text-sm rounded-xl mt-4"
            >
              Daftar Sekarang
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
