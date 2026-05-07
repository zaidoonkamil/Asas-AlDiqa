"use client";

import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

const navLinks = [
  { label: "الرئيسية", href: "#home" },
  { label: "عن الشركة", href: "#about" },
  { label: "منتجاتنا", href: "#products" },
  { label: "لماذا نحن", href: "#why-us" },
  { label: "تواصل معنا", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const goTo = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className="sticky top-0 z-50 w-full transition-all duration-300"
      style={{
        background: scrolled
          ? "rgba(6, 16, 26, 0.97)"
          : "rgba(6, 16, 26, 0.88)",
        borderBottom: scrolled
          ? "1px solid rgba(201, 168, 76, 0.2)"
          : "1px solid rgba(201, 168, 76, 0.1)",
        backdropFilter: "blur(16px)",
        boxShadow: scrolled ? "0 4px 32px rgba(0,0,0,0.4)" : "none",
      }}
    >
      <div className="site-container">
        <div className="flex min-h-[4.5rem] items-center justify-between gap-6 py-3">
          {/* Logo */}
          <button
            type="button"
            onClick={() => goTo("#home")}
            className="group flex min-w-0 items-center gap-3.5 text-right"
          >
            <span
              className="gold-surface animate-pulse-ring flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-black shadow-[0_0_28px_rgba(201,168,76,0.25)] transition-transform duration-200 group-hover:scale-105"
            >
              أ
            </span>
            <span className="min-w-0">
              <span className="block text-[0.65rem] font-black tracking-[0.2em] text-[#c9a84c] uppercase">
                شركة
              </span>
              <span className="block truncate text-[0.9rem] font-black text-white transition-colors duration-200 group-hover:text-[#e8c97a]">
                أساس الدقة للتجارة العامة
              </span>
              <span className="block text-[0.65rem] text-[#5a6a7a]">محدودة المسؤولية</span>
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => goTo(link.href)}
                className="group relative rounded-lg px-4 py-2.5 text-sm font-semibold text-[#a0b0c0] transition-colors duration-200 hover:text-white"
              >
                <span className="absolute inset-0 rounded-lg bg-[rgba(201,168,76,0)] transition-colors duration-200 group-hover:bg-[rgba(201,168,76,0.07)]" />
                <span className="relative">{link.label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {/* CTA */}
            <button
              type="button"
              onClick={() => goTo("#contact")}
              className="gold-surface btn-gold hidden rounded-lg md:inline-flex"
            >
              تواصل معنا
            </button>

            {/* Hamburger */}
            <button
              type="button"
              aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
              onClick={() => setMenuOpen((v) => !v)}
              className="flex rounded-lg border border-[rgba(201,168,76,0.22)] p-2.5 text-[#c9a84c] transition-all duration-200 hover:border-[rgba(201,168,76,0.45)] hover:bg-[rgba(201,168,76,0.07)] lg:hidden"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <nav className="grid gap-1.5 border-t border-[rgba(201,168,76,0.12)] py-4 lg:hidden">
            {navLinks.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => goTo(link.href)}
                className="rounded-lg px-4 py-3 text-right text-sm font-semibold text-[#a0b4c4] transition-colors duration-200 hover:bg-[rgba(201,168,76,0.07)] hover:text-white"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => goTo("#contact")}
              className="gold-surface mt-1 rounded-lg px-4 py-3 text-sm font-black"
            >
              تواصل معنا
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
