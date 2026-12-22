"use client";

import { useLanguage } from "@/context/LanguageContext";

// أيقونات ثابتة بالترتيب: Email, Phone, Office, Response Time
const icons = ["✉", "📞", "📍", "💬"];

// Contact Section - بدون form، بس contact info card محوّطة بشكل كويس
const Contact = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-24 bg-slate-50 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-navy mb-4">
            {t.contact.heading}
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">{t.contact.subtitle}</p>
        </div>

        {/* Contact cards - centered, wider */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-navy rounded-2xl p-10 text-white">
            <h3 className="text-xl font-bold mb-10 text-center">{t.contact.cardTitle}</h3>

            <div className="grid sm:grid-cols-2 gap-8">
              {t.contact.items.map((item, i) => (
                <div key={item.label} className="flex gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-gold text-xl flex-shrink-0"
                    style={{ background: "rgba(255,255,255,0.08)" }}
                  >
                    {icons[i]}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-white mb-1">{item.label}</p>
                    {item.lines.map((line) => (
                      <p key={line} className="text-blue-200 text-sm break-words">
                        {line.includes("@") ? (
                          <a href={`mailto:${line}`} className="hover:text-gold">{line}</a>
                        ) : line.startsWith("+") ? (
                          <a href={`tel:${line.replace(/\s/g, "")}`} dir="ltr" className="inline-block hover:text-gold">{line}</a>
                        ) : (
                          line
                        )}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
