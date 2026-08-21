const partners = ["GOOGLE EDUCATION", "MICROSOFT", "JSIT INDONESIA", "EOS MODEL"];

const TrustBar = () => {
  return (
    <section className="py-16 bg-secondary border-y border-border text-center">
      <div className="container mx-auto px-6">
        <p className="text-center text-xs font-black text-muted-foreground uppercase tracking-[0.4em] mb-12">
          Kemitraan & Standar Pendidikan
        </p>
        <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {partners.map((p) => (
            <div key={p} className="font-black text-2xl tracking-tighter text-foreground">
              {p}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
