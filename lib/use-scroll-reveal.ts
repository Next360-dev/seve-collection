"use client";

import { useEffect } from "react";

export function useScrollReveal() {
  useEffect(() => {
    function checkScroll() {
      const triggerBottom = window.innerHeight * 0.85;
      document.querySelectorAll(".reveal").forEach((box) => {
        const rect = box.getBoundingClientRect();
        if (rect.top < triggerBottom) {
          box.classList.add("active");
        }
      });
    }

    window.addEventListener("scroll", checkScroll);
    checkScroll();

    return () => window.removeEventListener("scroll", checkScroll);
  }, []);
}
