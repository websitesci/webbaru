import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import { lazy, Suspense } from "react";
import Index from "./pages/Index";

// Lazy load all non-landing pages
const Profile = lazy(() => import("./pages/Profile"));
const ProfileGuru = lazy(() => import("./pages/ProfileGuru"));
const MadrasahIbtidaiyah = lazy(() => import("./pages/MadrasahIbtidaiyah"));
const MadrasahTsanawiyah = lazy(() => import("./pages/MadrasahTsanawiyah"));
const MadrasahAliyah = lazy(() => import("./pages/MadrasahAliyah"));
const BoardingSchool = lazy(() => import("./pages/BoardingSchool"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogDetail = lazy(() => import("./pages/BlogDetail"));
const Ekstrakurikuler = lazy(() => import("./pages/Ekstrakurikuler"));
const Galeri = lazy(() => import("./pages/Galeri"));
const Aplikasi = lazy(() => import("./pages/Aplikasi"));
const Daftar = lazy(() => import("./pages/Daftar"));
const Kontak = lazy(() => import("./pages/Kontak"));
const Karir = lazy(() => import("./pages/Karir"));
const Pembiayaan = lazy(() => import("./pages/Pembiayaan"));
const Filosofi = lazy(() => import("./pages/Filosofi"));
const AuthSpmb = lazy(() => import("./pages/AuthSpmb"));
const FormulirSpmb = lazy(() => import("./pages/FormulirSpmb"));
const DaftarSpmb = lazy(() => import("./pages/DaftarSpmb"));
const TerimaKasih = lazy(() => import("./pages/TerimaKasih"));
const BuatPassword = lazy(() => import("./pages/BuatPassword"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Admin (lazy)
const Login = lazy(() => import("./pages/admin/Login"));
const AdminLayout = lazy(() => import("./components/admin/AdminLayout"));
const Dashboard = lazy(() => import("./pages/admin/Dashboard"));
const BeritaList = lazy(() => import("./pages/admin/BeritaList"));
const BeritaForm = lazy(() => import("./pages/admin/BeritaForm"));
const GuruList = lazy(() => import("./pages/admin/GuruList"));
const GaleriAdmin = lazy(() => import("./pages/admin/GaleriAdmin"));
const EkskulAdmin = lazy(() => import("./pages/admin/EkskulAdmin"));
const PendaftaranList = lazy(() => import("./pages/admin/PendaftaranList"));
const PesanList = lazy(() => import("./pages/admin/PesanList"));
const UserManagement = lazy(() => import("./pages/admin/UserManagement"));
const MediaManager = lazy(() => import("./pages/admin/MediaManager"));

const queryClient = new QueryClient();

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/profile-guru" element={<ProfileGuru />} />
              <Route path="/mi" element={<MadrasahIbtidaiyah />} />
              <Route path="/mts" element={<MadrasahTsanawiyah />} />
              <Route path="/ma" element={<MadrasahAliyah />} />
              <Route path="/boarding" element={<BoardingSchool />} />
              <Route path="/berita" element={<Blog />} />
              <Route path="/berita/:slug" element={<BlogDetail />} />
              <Route path="/ekstrakurikuler" element={<Ekstrakurikuler />} />
              <Route path="/galeri" element={<Galeri />} />
              <Route path="/aplikasi" element={<Aplikasi />} />
              <Route path="/daftar" element={<Daftar />} />
              <Route path="/kontak" element={<Kontak />} />
              <Route path="/karir" element={<Karir />} />
              <Route path="/pembiayaan" element={<Pembiayaan />} />
              <Route path="/filosofi" element={<Filosofi />} />
              <Route path="/auth-spmb" element={<AuthSpmb />} />
              <Route path="/formulir-spmb" element={<FormulirSpmb />} />
              <Route path="/daftar-spmb" element={<DaftarSpmb />} />
              <Route path="/terima-kasih" element={<TerimaKasih />} />
              <Route path="/buat-password" element={<BuatPassword />} />
              
              {/* Admin Routes */}
              <Route path="/pengelola/login" element={<Login />} />
              <Route path="/pengelola" element={<AdminLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="berita" element={<BeritaList />} />
                <Route path="berita/:id" element={<BeritaForm />} />
                <Route path="guru" element={<GuruList />} />
                <Route path="galeri" element={<GaleriAdmin />} />
                <Route path="ekskul" element={<EkskulAdmin />} />
                <Route path="pendaftaran" element={<PendaftaranList />} />
                <Route path="pesan" element={<PesanList />} />
                <Route path="users" element={<UserManagement />} />
                <Route path="media" element={<MediaManager />} />
              </Route>

              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
