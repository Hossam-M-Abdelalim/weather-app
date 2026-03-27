import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { translations } from "@/constants/translations";

type Lang = keyof typeof translations;

type TranslationSet = {
  home: string;
  explore: string;
  language: string;
  feelsLike: string;
  humidity: string;
  wind: string;
  today: string;
  timeline: string;
  hourly: string;
  refresh: string;
  updatedNow: string;
  chooseLanguage: string;
  english: string;
  arabic: string;
  french: string;
  spanish: string;
};

type LanguageContextType = {
  lang: Lang;
  setLanguage: (lang: Lang) => void;
  t: TranslationSet;
};

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  setLanguage: () => {},
  t: translations.en,
});

export function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    loadLanguage();
  }, []);

  const loadLanguage = async () => {
    try {
      const saved = await AsyncStorage.getItem("lang");

      if (saved && saved in translations) {
        setLang(saved as Lang);
      }
    } catch (error) {
      console.log("Failed to load language", error);
    }
  };

  const setLanguage = async (newLang: Lang) => {
    try {
      setLang(newLang);
      await AsyncStorage.setItem("lang", newLang);
    } catch (error) {
      console.log("Failed to save language", error);
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLanguage,
        t: translations[lang] as TranslationSet,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);