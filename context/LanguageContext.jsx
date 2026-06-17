"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { translations } from "@/lib/translations";

const LanguageContext = createContext(undefined);

const SUPPORTED_LANGUAGES = ["en", "ar", "bg"];

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState("en");

  // استرجاع اللغة المحفوظة عند تحميل الموقع
  useEffect(() => {
    const saved = window.localStorage.getItem("talunex-lang");
    if (SUPPORTED_LANGUAGES.includes(saved)) {
      setLanguageState(saved);
    }
  }, []);

  // تحديث اتجاه الصفحة + الـ lang attribute + الحفظ في localStorage كل ما اللغة تتغير
  // العربي بس هو اللي RTL، الإنجليزي والبرتغالي LTR
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    window.localStorage.setItem("talunex-lang", language);
  }, [language]);

  const setLanguage = (lang) => {
    if (SUPPORTED_LANGUAGES.includes(lang)) {
      setLanguageState(lang);
    }
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside a LanguageProvider");
  }
  return context;
}

