"use client";

import { createContext, useContext, type ReactNode } from "react";
import { siteContent, type Language } from "@/content/site";
import { localPath } from "@/lib/site";

const LanguageContext = createContext<Language>("en");

/** The language comes from the address: /, /fr/, /es/ or /ar/. */
export function LanguageProvider({ language, children }: { language: Language; children: ReactNode }) {
  return <LanguageContext.Provider value={language}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const language = useContext(LanguageContext);
  return {
    language,
    content: siteContent[language],
    /** The address of a page in the current language. */
    to: (path: string) => localPath(language, path),
  };
}
