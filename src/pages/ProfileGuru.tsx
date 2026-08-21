import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, Award, BookOpen, Users, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { supabase } from "@/integrations/supabase/client";

type Teacher = {
  id: string;
  name: string;
  position: string;
  department: string;
  specialization: string | null;
  education: string | null;
  experience: string | null;
  achievements: string[] | null;
  image_url: string | null;
  image_alt_text: string | null;
  sort_order: number | null;
  is_active: boolean | null;
};

const departments = [
  { key: "all", label: "Semua", icon: Users },
  { key: "pimpinan", label: "Pimpinan", icon: Award },
  { key: "manajemen", label: "Manajemen", icon: Award },
  { key: "tahfidz", label: "Tahfidz & Agama", icon: BookOpen },
  { key: "stem", label: "STEM & Sains", icon: GraduationCap },
  { key: "bahasa", label: "Bahasa & Sosial", icon: GraduationCap },
  { key: "seni", label: "Seni & Kreativitas", icon: GraduationCap },
  { key: "bk", label: "Bimbingan Konseling", icon: Users },
];

const ProfileGuru = () => {
  const [activeDepartment, setActiveDepartment] = useState("all");
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeachers = async () => {
      const { data } = await supabase
        .from("teachers")
        .select("*")
        .eq("is_active", true)
        .order("sort_order");
      if (data) setTeachers(data);
      setLoading(false);
    };
    fetchTeachers();
  }, []);

  const filteredTeachers = useMemo(() => {
    if (activeDepartment === "all") return teachers;
    return teachers.filter((teacher) => teacher.department === activeDepartment);
  }, [activeDepartment, teachers]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <header className="bg-primary text-primary-foreground pt-32 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        </div>
        <div className="container mx-auto px-6 relative z-10 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent/20 border border-accent/30 rounded-full text-accent text-[10px] font-black uppercase tracking-widest mb-6"
          >
            <Award className="w-3 h-3" /> Tim Pengajar Berkualitas
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl lg:text-7xl font-black mb-6 tracking-tight leading-tight"
          >
            Guru <span className="text-accent">Profesional</span> & Inspiratif
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-primary-foreground/80 font-medium leading-relaxed text-balance"
          >
            Tenaga pendidik bersertifikat dan berpengalaman yang mendedikasikan hidupnya untuk membimbing generasi Qur'ani yang cerdas dan berakhlak mulia.
          </motion.p>
        </div>
      </header>

      {/* Stats Section */}
      <section className="py-12 bg-background border-b border-border">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-1">
              <h4 className="text-4xl font-black text-primary">{teachers.length}+</h4>
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Guru Profesional</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="space-y-1">
              <h4 className="text-4xl font-black text-primary">100%</h4>
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Bersertifikat</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="space-y-1">
              <h4 className="text-4xl font-black text-primary">15+</h4>
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Tahun Pengalaman</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="space-y-1">
              <h4 className="text-4xl font-black text-primary">S2/S3</h4>
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Pendidikan Magister</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Department Filter */}
      <section className="container mx-auto px-6 py-12">
        <div className="bg-secondary p-4 rounded-[2.5rem] border border-border">
          <div className="flex flex-wrap justify-center gap-3">
            {departments.map((dept) => (
              <button
                key={dept.key}
                onClick={() => setActiveDepartment(dept.key)}
                className={`flex items-center gap-2 px-6 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${
                  activeDepartment === dept.key
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "bg-background text-muted-foreground hover:bg-primary/10 hover:text-primary"
                }`}
              >
                <dept.icon className="w-4 h-4" />
                {dept.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Teachers Grid */}
      <main className="container mx-auto px-6 pb-24">
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDepartment}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            >
              {filteredTeachers.map((teacher, i) => (
                <motion.div
                  key={teacher.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                >
                  <Card className="group hover:-translate-y-2 hover:shadow-xl transition-all duration-300 overflow-hidden border-border">
                    <CardContent className="p-6 space-y-6">
                      <div className="flex justify-center">
                        <Avatar className="w-24 h-24 border-4 border-primary/20 group-hover:border-primary transition-colors">
                          <AvatarImage src={teacher.image_url || undefined} alt={teacher.image_alt_text || teacher.name} />
                          <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-black">
                            {teacher.name.split(" ")[1]?.charAt(0) || teacher.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                      </div>
                      <div className="text-center space-y-2">
                        <h3 className="text-lg font-black text-foreground leading-tight">{teacher.name}</h3>
                        <p className="text-xs font-bold text-primary uppercase tracking-widest">{teacher.position}</p>
                        <p className="text-xs text-muted-foreground">{teacher.specialization}</p>
                      </div>
                      <div className="space-y-3 pt-4 border-t border-border">
                        {teacher.education && (
                          <div className="space-y-1">
                            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Pendidikan</p>
                            <p className="text-xs text-foreground font-medium">{teacher.education}</p>
                          </div>
                        )}
                        {teacher.experience && (
                          <div className="space-y-1">
                            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Pengalaman</p>
                            <p className="text-xs text-foreground font-bold">{teacher.experience}</p>
                          </div>
                        )}
                      </div>
                      {teacher.achievements && teacher.achievements.length > 0 && (
                        <div className="space-y-2 pt-4 border-t border-border">
                          <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Prestasi</p>
                          <ul className="space-y-1.5">
                            {teacher.achievements.map((achievement, idx) => (
                              <li key={idx} className="text-xs text-muted-foreground flex items-start gap-2">
                                <span className="text-primary mt-0.5">•</span>
                                <span className="flex-1">{achievement}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
              {filteredTeachers.length === 0 && (
                <div className="col-span-full text-center py-20 text-muted-foreground">
                  <p className="text-lg font-bold">Belum ada data guru di departemen ini.</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </main>

      {/* CTA Section */}
      <section className="py-24 container mx-auto px-6 bg-secondary">
        <div className="bg-primary rounded-[4rem] p-10 lg:p-20 text-primary-foreground relative overflow-hidden shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="lg:w-3/5 space-y-6">
            <div className="inline-block px-6 py-2 bg-accent text-accent-foreground rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
              Bergabung dengan Tim Terbaik
            </div>
            <h2 className="text-4xl lg:text-6xl font-black tracking-tight leading-tight">
              Ingin Menjadi Bagian dari Keluarga Besar SCI?
            </h2>
            <p className="text-xl text-primary-foreground/90 font-medium max-w-2xl leading-relaxed">
              Kami membuka kesempatan bagi pendidik profesional yang ingin berkontribusi dalam mencetak generasi Qur'ani yang unggul.
            </p>
          </div>
          <div className="lg:w-2/5 flex flex-col gap-4 w-full">
            <Link
              to="/karir"
              className="w-full px-12 py-6 bg-accent text-accent-foreground font-black rounded-[2.5rem] hover:opacity-90 transition-all shadow-xl uppercase tracking-widest text-sm flex items-center justify-center gap-3"
            >
              <Users className="w-5 h-5" /> Lihat Lowongan
            </Link>
          </div>
          <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none" />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProfileGuru;
