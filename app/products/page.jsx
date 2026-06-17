"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

// أيقونات الميزات ثابتة بالترتيب: MBTI, Smart Scoring, AI Assistant, Multi-Tenant
const featureIcons = ["MBTI", "AI", "Bot", "DB"];

export default function Products() {
  const { t, language } = useLanguage();
  const isRtl = language === "ar";

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50 pt-28 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-navy transition-colors mb-10"
        >
          {isRtl ? "→" : "←"} {t.products.backHome}
        </Link>

        <div className="text-center mb-16">
          <span className="text-gold text-sm font-semibold uppercase tracking-widest mb-3 block">
            {t.products.label}
          </span>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-navy mb-5">
            {t.products.heading}
          </h1>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">{t.products.subtitle}</p>
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="h-1.5 bg-gradient-to-r from-navy via-gold to-navy"></div>
          <div className="p-10 md:p-14">
            <div className="flex flex-col md:flex-row md:items-start gap-8">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-navy to-blue-800 flex items-center justify-center flex-shrink-0 shadow-lg">
                <span className="text-3xl">&#127963;</span>
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <h2 className="text-3xl font-display font-bold text-navy">
                    {t.products.productTitle}
                  </h2>
                  <span className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold px-3 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                    {t.products.badge}
                  </span>
                </div>

                <p className="text-gray-500 text-lg leading-relaxed mb-8">
                  {t.products.description}
                </p>

                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  {t.products.features.map((feature, i) => (
                    <div key={feature} className="flex items-center gap-3 bg-slate-50 rounded-xl px-4 py-3">
                      <span className="text-xs font-bold text-navy bg-navy/10 px-2 py-1 rounded-lg">
                        {featureIcons[i]}
                      </span>
                      <span className="text-sm font-medium text-navy">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    disabled
                    className="bg-navy text-white text-sm font-semibold px-6 py-3 rounded-full cursor-not-allowed opacity-50"
                  >
                    {t.products.button}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-gray-400 text-sm mt-10">{t.products.footerLine}</p>
      </div>
    </div>
  );
}
