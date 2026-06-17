"use client";

import { useLanguage } from "@/context/LanguageContext";

// About / Talent section
const About = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-24 bg-white px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <span className="text-gold text-sm font-semibold uppercase tracking-widest mb-3 block">
              {t.about.label}
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-navy mb-6 leading-tight">
              {t.about.heading}
            </h2>
            <p className="text-gray-500 leading-relaxed mb-6">{t.about.p1}</p>
            <p className="text-gray-500 leading-relaxed mb-8">{t.about.p2}</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-5">
            {t.about.stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-slate-50 rounded-2xl p-7 border border-gray-100 hover:border-gold/40 transition-colors"
              >
                <p className="text-4xl font-display font-bold text-navy mb-1">{stat.value}</p>
                <p className="text-gray-500 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
