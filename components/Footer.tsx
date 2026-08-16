const LINKS = [
  {
    title: "Navigation",
    items: ["Collection", "About", "Journal", "Stores"],
  },
  {
    title: "Social",
    items: ["Instagram", "Pinterest", "Twitter"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#111] text-white py-20 px-6">
      <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="col-span-1 md:col-span-2">
          <h4 className="font-primary text-3xl mb-8">SÈVE</h4>
          <p className="text-gray-400 text-sm max-w-sm font-light leading-relaxed">
            A study in reduction. We create essential objects for the modern
            wardrobe, focusing on form, material, and longevity.
          </p>
        </div>

        {/* Link Columns */}
        {LINKS.map((col) => (
          <div key={col.title}>
            <h5 className="uppercase text-xs tracking-widest mb-6 text-gray-500">
              {col.title}
            </h5>
            <ul className="space-y-4 text-sm font-light text-gray-300">
              {col.items.map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-white transition">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom */}
      <div className="max-w-screen-xl mx-auto mt-20 pt-8 border-t border-gray-800 flex justify-between items-center text-[10px] uppercase tracking-widest text-gray-500">
        <span>&copy; 2025 Seve Studio</span>
        <span>Privacy & Terms</span>
      </div>
    </footer>
  );
}
