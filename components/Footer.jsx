"use client";

import Image from "next/image";
import Link from "next/link";
import logoImg from "@/public/images/logo.png";
import { useLanguage } from "@/context/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  // كل لينك مربوط بـ id ثابت للسكشن (إنجليزي) + النص المعروض من الترجمة
  const servicesLinks = [
    { id: "services", label: t.footer.servicesLinks[0] },
    { id: "services", label: t.footer.servicesLinks[1] },
    { id: "services", label: t.footer.servicesLinks[2] },
  ];

  const companyLinks = [
    { id: "about", label: t.footer.companyLinks[0] },
    { id: "services", label: t.footer.companyLinks[1] },
    { id: "contact", label: t.footer.companyLinks[2] },
  ];

  return (
    <footer className="bg-[#07142B] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Top */}
        <div className="flex flex-col items-center text-center mb-14">
          <Image src={logoImg} alt="TALUNEX" className="w-40 mb-6 brightness-200" />

          <h3 className="text-white text-2xl font-bold mb-4">TALUNEX</h3>

          <p className="text-slate-300 max-w-xl leading-relaxed">{t.footer.description}</p>
        </div>

        {/* Links */}
        <div className="grid md:grid-cols-3 gap-12 border-t border-white/10 pt-12">
          <div>
            <h4 className="text-white font-semibold mb-5">{t.footer.servicesHeading}</h4>

            <ul className="space-y-3 text-slate-400">
              {servicesLinks.map((link, i) => (
                <li key={`services-${i}`}>
                  <Link href={`/#${link.id}`} className="hover:text-[#D4AF37] transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5">{t.footer.companyHeading}</h4>

            <ul className="space-y-3 text-slate-400">
              {companyLinks.map((link, i) => (
                <li key={`company-${i}`}>
                  <Link href={`/#${link.id}`} className="hover:text-[#D4AF37] transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5">{t.footer.contactHeading}</h4>

            <ul className="space-y-3 text-slate-400">
              <li>
                <a href="mailto:talunex.co@gmail.com" className="hover:text-[#D4AF37] transition">
                  talunex.co@gmail.com
                </a>
              </li>
              <li>
                <a href="mailto:talunex2026@gmail.com" className="hover:text-[#D4AF37] transition">
                  talunex2026@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+359895667660" dir="ltr" className="inline-block hover:text-[#D4AF37] transition">
                  +359 89 566 7660
                </a>
              </li>
              <li>
                <a href="tel:+359895667662" dir="ltr" className="inline-block hover:text-[#D4AF37] transition">
                  +359 89 566 7662
                </a>
              </li>
              <li>{t.footer.country}</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm mx-auto">
              {t.footer.rights}
        </p>

        
        </div>
      </div>
    </footer>
  );
};

export default Footer;
