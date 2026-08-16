"use client";

const PRODUCTS = [
  {
    name: "Noir Blazer",
    price: "$450",
    image:
      "https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?q=80&w=1964&auto=format&fit=crop",
    alt: "Noir Blazer",
    showOnLg: true,
  },
  {
    name: "Cashmere Knit",
    price: "$320",
    image:
      "https://images.unsplash.com/photo-1621335829175-95f437384d7c?q=80&w=1935&auto=format&fit=crop",
    alt: "Cashmere Knit",
    showOnLg: true,
  },
  {
    name: "Pleated Trouser",
    price: "$280",
    image:
      "https://images.unsplash.com/photo-1518331647614-7a1f04cd34cf?q=80&w=1969&auto=format&fit=crop",
    alt: "Pleated Trouser",
    showOnLg: true,
  },
  {
    name: "Oxford Shirt",
    price: "$180",
    image:
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=2525&auto=format&fit=crop",
    alt: "Oxford Shirt",
    showOnLg: true,
  },
  {
    name: "Silk Scarf",
    price: "$90",
    image:
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?q=80&w=2670&auto=format&fit=crop",
    alt: "Silk Scarf",
    showOnLg: true,
  },
  {
    name: "Leather Loafer",
    price: "$240",
    image:
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1974&auto=format&fit=crop",
    alt: "Leather Loafer",
    showOnLg: true,
  },
];

export default function Products() {
  return (
    <section className="px-4 md:px-8 pb-32 bg-white">
      {/* Header */}
      <div className="flex justify-between items-end mb-16 px-2 reveal">
        <h2 className="font-primary text-3xl md:text-5xl">
          Selected Pieces
        </h2>
        <a
          href="#"
          className="text-xs uppercase tracking-widest hidden md:block hover:opacity-60"
        >
          View All Objects
        </a>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-12 md:gap-x-8">
        {PRODUCTS.map((product, i) => (
          <div
            key={product.name}
            className={`group cursor-pointer reveal stagger-col ${
              i >= 3 ? "hidden lg:block" : ""
            }`}
          >
            <div className="img-container aspect-[3/4] mb-4 bg-gray-100">
              <img
                src={product.image}
                className="h-full w-full object-cover"
                alt={product.alt}
              />
            </div>
            <div className="flex justify-between items-baseline px-1">
              <h4 className="text-sm uppercase tracking-wider text-text-primary">
                {product.name}
              </h4>
              <span className="text-sm font-light text-text-secondary">
                {product.price}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Shop All CTA */}
      <div className="text-center mt-20 reveal">
        <a
          href="#"
          className="inline-block border border-black px-12 py-3 text-xs uppercase tracking-[0.25em] hover:bg-black hover:text-white transition duration-300"
        >
          Shop All
        </a>
      </div>
    </section>
  );
}
