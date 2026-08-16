"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop"
          alt="Editorial Campaign"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Center Content */}
      <div className="relative z-10 text-center text-white p-4">
        <motion.p
          className="uppercase text-xs md:text-sm tracking-[0.3em] mb-4 opacity-90"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Collection 2025
        </motion.p>
        <motion.h1
          className="text-5xl md:text-7xl lg:text-9xl font-normal font-primary tracking-wider mb-8 hero-text-shadow"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          ETHEREAL
        </motion.h1>
        <motion.a
          href="#collection"
          className="inline-block border border-white px-8 py-3 text-xs uppercase tracking-[0.25em] hover:bg-white hover:text-black transition duration-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          View Lookbook
        </motion.a>
      </div>

      {/* Bottom Left Info */}
      <div className="absolute bottom-6 left-6 text-white text-[10px] uppercase tracking-widest hidden md:block">
        Based in Paris
        <br />
        Est. 2024
      </div>

      {/* Bottom Right Rotating Ring */}
      <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 z-20">
        <div className="relative w-16 h-16 md:w-24 md:h-24 flex items-center justify-center group cursor-pointer hover:scale-110 transition-transform duration-500">
          {/* Rotating Text */}
          <div className="absolute inset-0 animate-[spin_12s_linear_infinite]">
            <svg className="w-full h-full" viewBox="0 0 100 100" overflow="visible">
              <defs>
                <path
                  id="circlePath"
                  d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                />
              </defs>
              <text
                fill="white"
                fontSize="11.5"
                fontFamily="sans-serif"
                fontWeight="600"
                letterSpacing="3"
              >
                <textPath href="#circlePath">
                  NEW SEASON • 2025 •
                </textPath>
              </text>
            </svg>
          </div>
          {/* Center Icon */}
          <div className="text-white text-base md:text-xl drop-shadow-lg relative z-10">
            ✦
          </div>
          {/* Glassmorphism */}
          <div className="absolute inset-2 bg-white/5 backdrop-blur-[2px] rounded-full -z-0" />
        </div>
      </div>
    </section>
  );
}
