"use client";

import { useState } from "react";
import { X } from "lucide-react";

const NAV_LINKS = [
  { label: "Collection 2025", href: "#" },
  { label: "Lookbook", href: "#collection" },
  { label: "About", href: "#" },
  { label: "Stores", href: "#" },
];

const TRENDING = ["New In", "Knitwear", "Accessories", "Editorials"];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      {/* Main Header */}
      <header className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex justify-between items-center bg-neutral-background text-brand-primary shadow-sm transition-colors duration-300">
        {/* Menu Trigger */}
        <button
          onClick={() => setMenuOpen(true)}
          className="flex items-center gap-3 group focus:outline-none"
        >
          <div className="space-y-1.5 group-hover:opacity-70 transition">
            <span className="block w-6 h-0.5 bg-brand-primary" />
            <span className="block w-6 h-0.5 bg-brand-primary" />
          </div>
          <span className="hidden md:block uppercase text-xs tracking-[0.2em] font-light">
            Menu
          </span>
        </button>

        {/* Centered Logo */}
        <a
          href="#"
          className="font-primary text-3xl md:text-4xl tracking-widest absolute left-1/2 transform -translate-x-1/2 font-medium"
        >
          SÈVE
        </a>

        {/* Right Actions */}
        <div className="flex items-center gap-6 md:gap-8">
          <button
            onClick={() => setSearchOpen(true)}
            className="hidden md:block uppercase text-xs tracking-[0.2em] cursor-pointer hover:opacity-70 focus:outline-none bg-transparent border-none p-0 font-light text-inherit"
          >
            Search
          </button>
          <span className="uppercase text-xs tracking-[0.2em] cursor-pointer hover:opacity-70">
            Cart (0)
          </span>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 bg-white z-[60] flex flex-col pt-24 px-8 h-screen w-full">
          <button
            onClick={() => setMenuOpen(false)}
            className="absolute top-6 right-6 text-2xl"
          >
            <X />
          </button>
          <div className="flex flex-col space-y-8 text-center mt-12">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-primary text-3xl pb-4 hover:italic transition-all"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 bg-white z-[70] flex flex-col items-center justify-center px-6">
          <button
            onClick={() => setSearchOpen(false)}
            className="absolute top-6 right-6 text-2xl hover:rotate-90 transition-transform duration-500"
          >
            <X />
          </button>

          <div className="w-full max-w-4xl text-center">
            <label className="block font-primary text-sm uppercase tracking-[0.3em] text-gray-400 mb-8">
              Type to Search
            </label>
            <div className="relative group w-full">
              <input
                type="text"
                placeholder="Try 'Silk Dress' or 'Winter'"
                className="w-full bg-transparent border-b border-gray-200 py-6 text-center text-3xl md:text-5xl font-primary focus:outline-none focus:border-black transition-colors placeholder-gray-200 text-black text-opacity-80"
                autoFocus
              />
            </div>

            <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-4 text-[10px] uppercase tracking-[0.2em] text-gray-500">
              <span className="text-gray-300">Trending:</span>
              {TRENDING.map((t) => (
                <a
                  key={t}
                  href="#"
                  className="hover:text-black transition underline underline-offset-4 decoration-transparent hover:decoration-black"
                >
                  {t}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
