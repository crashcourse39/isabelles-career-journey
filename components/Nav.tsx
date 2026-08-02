"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function Nav({ name }: { name: string }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? "bg-[#F5EFE0]/90 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 md:px-16 h-16 flex items-center justify-between">
        <span
          className="font-heading font-bold text-lg text-[#1C1917] tracking-tight"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          {name}
        </span>
        <Link
          href="/builds"
          className="text-sm font-medium text-[#B07D3A] hover:text-[#1C1917] transition-colors flex items-center gap-1"
        >
          My AI Builds →
        </Link>
      </div>
    </nav>
  );
}
