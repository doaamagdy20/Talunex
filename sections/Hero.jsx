"use client";

import Image from "next/image";
import logoImg from "@/public/images/logo.png";
import { useLanguage } from "@/context/LanguageContext";

// Hero Section
const Hero = () => {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-slate-50 to-blue-50 px-6 pt-24 pb-16 text-center mb-10"
    >
      {/* اللوجو الحقيقي */}
      <div className="mt-16 mb-10 flex items-center justify-center">
        <Image src={logoImg} alt="TALUNEX" className="w-56 md:w-64 h-auto" priority />
      </div>

      {/* Headline */}
      <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6">
        <span className="text-navy block">{t.hero.line1}</span>
        <span className="block">
          <span className="text-blue-500">{t.hero.line2a}</span>{" "}
          <span className="text-gold">{t.hero.line2b}</span>
        </span>
        <span className="text-navy block">{t.hero.line3}</span>
      </h1>

      {/* Subtitle */}
      <p className="max-w-xl text-gray-500 text-lg mb-10 leading-relaxed">
        {t.hero.subtitle}
      </p>
    </section>
  );
};

export default Hero;
