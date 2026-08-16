const ARTICLES = [
  {
    category: "Editorials",
    title: "Paris: Behind the Scenes",
    description:
      "An intimate look at the preparation behind our Spring 2025 presentation in the heart of Le Marais.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop",
    alt: "Fashion Week",
    stagger: false,
  },
  {
    category: "Craftsmanship",
    title: "The Art of Linen",
    description:
      "Exploring the sustainable practices and heritage techniques used to create our signature summer fabrics.",
    image:
      "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1974&auto=format&fit=crop",
    alt: "Atelier",
    stagger: true,
  },
];

export default function Journal() {
  return (
    <section className="py-24 px-6 md:px-20 bg-neutral-surface">
      <div className="max-w-7xl mx-auto">
        <div className="border-t border-gray-300 mb-12" />
        <div className="flex justify-between items-center mb-12 reveal">
          <h2 className="font-primary text-3xl">The Journal</h2>
          <a
            href="#"
            className="text-xs uppercase tracking-widest border-b border-transparent hover:border-black transition"
          >
            Read All
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          {ARTICLES.map((article) => (
            <article
              key={article.title}
              className={`group cursor-pointer reveal ${
                article.stagger ? "md:pt-24" : ""
              }`}
            >
              <div className="img-container w-full aspect-[4/3] mb-6">
                <img
                  src={article.image}
                  alt={article.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">
                  {article.category}
                </span>
                <h3 className="font-primary text-2xl mb-3 group-hover:italic transition-all">
                  {article.title}
                </h3>
                <p className="text-sm text-text-secondary leading-6 mb-4">
                  {article.description}
                </p>
                <span className="text-xs uppercase tracking-wider underline underline-offset-4">
                  Read Story
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
