"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import logo from "@/public/images/logo.png";
import { useLanguage } from "@/context/LanguageContext";

// أيقونة الكرة الأرضية (نفس تصميم زرار تغيير اللغة)
const GlobeIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-blue-500"
  >
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="2" y1="12" x2="22" y2="12"></line>
    <path d="M12 2a14.5 14.5 0 0 1 0 20a14.5 14.5 0 0 1 0-20"></path>
  </svg>
);

const LANGUAGES = [
  { code: "en", short: "EN", name: "English" },
  { code: "ar", short: "AR", name: "العربية" },
  { code: "bg", short: "BG", name: "Български" },
];

// زرار/قائمة تبديل اللغة بين EN / AR / PT
const LanguageToggle = ({ className = "" }) => {
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  const current = LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[0];

  // قفل القائمة لما تدوس برّه منها
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={`relative ${className}`} ref={wrapperRef}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 transition-colors rounded-full px-3 py-1.5 text-sm font-semibold text-gray-700"
        aria-label="Change language"
        aria-expanded={open}
      >
        <GlobeIcon />
        <span>{current.short}</span>
      </button>

      {open && (
        <div className="absolute top-full mt-2 end-0 bg-white border border-gray-100 rounded-xl shadow-lg overflow-hidden min-w-[150px] z-50">
          {LANGUAGES.map((lng) => (
            <button
              key={lng.code}
              onClick={() => {
                setLanguage(lng.code);
                setOpen(false);
              }}
              className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 text-sm text-start transition-colors hover:bg-slate-50 ${
                lng.code === language ? "text-navy font-semibold bg-slate-50" : "text-gray-600"
              }`}
            >
              <span>{lng.name}</span>
              <span className="text-gray-400 text-xs">{lng.short}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// Navbar
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useLanguage();

  // الـ id في الإنجليزي عشان لينكات الـ anchor تفضل ثابتة زي الـ id بتاع السكشن، والنص المعروض بياخد ترجمته
  const anchorLinks = [
    { id: "services", label: t.nav.services },
    { id: "about", label: t.nav.about },
    { id: "contact", label: t.nav.contact },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image src={logo} alt="TALUNEX Logo" className="h-20 w-auto" priority />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {anchorLinks.map((link) => (
            <Link
              key={link.id}
              href={`/#${link.id}`}
              className="text-sm font-medium text-gray-600 hover:text-navy transition-colors"
            >
              {link.label}
            </Link>
          ))}
          {/* Our Products لينك يروح لصفحة منفصلة */}
          <Link
            href="/products"
            className="text-sm font-medium text-gray-600 hover:text-navy transition-colors"
          >
            {t.nav.products}
          </Link>

          <LanguageToggle />
        </div>

        {/* Mobile: Language toggle + Hamburger */}
        <div className="md:hidden flex items-center gap-3">
          <LanguageToggle />
          <button
            className="text-gray-700 flex flex-col gap-1.5"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <div className="w-6 h-0.5 bg-current"></div>
            <div className="w-6 h-0.5 bg-current"></div>
            <div className="w-6 h-0.5 bg-current"></div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
          {anchorLinks.map((link) => (
            <Link
              key={link.id}
              href={`/#${link.id}`}
              className="text-sm font-medium text-gray-600"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/products"
            className="text-sm font-medium text-gray-600"
            onClick={() => setMenuOpen(false)}
          >
            {t.nav.products}
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

