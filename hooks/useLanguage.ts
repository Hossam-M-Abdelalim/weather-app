import { useState } from "react";
import { translations } from "@/constants/translations";

export function useLanguage() {
  const [lang, setLang] = useState<"en" | "ar">("en");

  const t = translations[lang];

  return {
    lang,
    setLang,
    t,
  };
}