import { motion } from "framer-motion";

const BlueThreadSection = () => {
  return (
    <section className="py-24 bg-background border-b border-border text-center" aria-labelledby="bluethread-heading">
      <div className="container mx-auto px-6 max-w-5xl space-y-10">
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-black uppercase tracking-[0.4em] text-sm italic" aria-hidden="true">THE BLUE THREAD</p>
          <h2 id="bluethread-heading" className="text-4xl lg:text-6xl font-black text-foreground tracking-tight leading-[1.1] text-balance">
            Al-Qur'an: Benang Biru yang Mengikat Setiap Langkah
          </h2>
        </motion.div>
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="text-xl text-muted-foreground font-medium leading-relaxed">
            Di Sekolah Cinta Ilmu (SCI), kami tidak memisahkan antara ilmu agama dan ilmu dunia. Al-Qur'an bukan sekadar pelajaran hafalan, melainkan{" "}
            <span className="text-primary font-bold italic">Benang Biru</span> yang mengikat seluruh proses pendidikan kami. Ia adalah ruh dalam pembentukan adab di MI, kekuatan mental di MTs, dan bahan bakar inovasi teknologi di MA.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default BlueThreadSection;
