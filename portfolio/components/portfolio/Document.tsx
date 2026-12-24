import type { ReactNode } from "react";
import { LanguageProvider } from "@/lib/language";
import { ThemeProvider } from "@/lib/theme";
import { maghribi, mona, naskh } from "@/lib/font";
import { languages, type Language } from "@/content/site";
import "@/app/global.css";
import "./portfolio.css";

/** Puts the saved theme on before the first paint. */
const theme = `try{if(localStorage.getItem("osas-theme")==="dark"){const r=document.documentElement;r.classList.replace("light","dark");r.style.colorScheme="dark"}}catch{}`;

export function Document({ language, children }: { language: Language; children: ReactNode }) {
  const { dir } = languages.find((l) => l.code === language)!;
  const arabic = language === "ar" ? `${maghribi.variable} ${naskh.variable}` : "";
  return (
    <html
      lang={language}
      dir={dir}
      className={`${mona.variable} ${arabic} light`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: theme }} />
        <LanguageProvider language={language}>
          <ThemeProvider>{children}</ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
