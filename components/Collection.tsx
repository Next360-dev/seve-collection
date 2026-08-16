const ITEMS = [
  {
    number: "01",
    label: "The Coat",
    title: "Structured Wool",
    description:
      "Crafted from Italian virgin wool, this piece embodies the intersection of masculine tailoring and feminine grace. An essential silhouette for the transition of seasons.",
    image:
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=1972&auto=format&fit=crop",
    alt: "Minimalist Coat",
    bgClass: "bg-neutral-surface",
  },
  {
    number: "02",
    label: "The Silk",
    title: "Fluid Motion",
    description:
      "Our signature silk fabrication provides a second-skin feel. Designed to move with you, capturing light and shadow in every step.",
    image:
      "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?q=80&w=2070&auto=format&fit=crop",
    alt: "Silk Dress",
    bgClass: "bg-white",
  },
];

export default function Collection() {
  return (
    <section className="w-full bg-white mb-20" id="collection">
      {ITEMS.map((item, i) => {
        const isReversed = i % 2 !== 0;
        return (
          <div
            key={item.number}
            className="grid grid-cols-1 md:grid-cols-2 gap-0"
          >
            {/* Image */}
            <div
              className={`img-container h-[70vh] md:h-[90vh] ${
                isReversed ? "order-1 md:order-2" : ""
              }`}
            >
              <img
                src={item.image}
                alt={item.alt}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div
              className={`flex flex-col justify-center items-start px-8 md:px-20 py-12 md:py-0 ${item.bgClass} ${
                isReversed ? "order-2 md:order-1" : ""
              }`}
            >
              <span className="text-xs font-bold uppercase tracking-[0.15em] mb-4 text-gray-400">
                {item.number} — {item.label}
              </span>
              <h3 className="font-primary text-3xl md:text-5xl mb-6 text-text-primary">
                {item.title}
              </h3>
              <p className="text-sm leading-7 text-text-secondary mb-8 font-light max-w-sm">
                {item.description}
              </p>
              <a
                href="#"
                className="text-xs uppercase tracking-widest border-b border-black pb-1 hover:text-gray-500 hover:border-gray-500 transition"
              >
                Shop Now
              </a>
            </div>
          </div>
        );
      })}
    </section>
  );
}
