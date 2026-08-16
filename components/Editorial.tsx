export default function Editorial() {
  return (
    <section className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden reveal">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop"
          className="w-full h-full object-cover"
          alt="Editorial Background"
        />
        <div className="absolute inset-0 bg-black/10" />
      </div>
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        <h2 className="text-white font-primary text-4xl md:text-6xl text-center tracking-widest leading-relaxed">
          FORM FOLLOWS
          <br />
          EMOTION
        </h2>
      </div>
    </section>
  );
}
