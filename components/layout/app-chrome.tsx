"use client";

import { useEffect } from "react";
import { useLenis } from "@/hooks/use-lenis";
import { useLanguageStore } from "@/stores/language-store";
import { FullscreenMenu } from "@/components/layout/fullscreen-menu";
import { Navbar } from "@/components/layout/navbar";
import { ScrollProgress } from "@/components/layout/scroll-progress";

export function AppChrome() {
  const language = useLanguageStore((state) => state.language);
  const hydrateLanguage = useLanguageStore((state) => state.hydrateLanguage);

  useLenis();

  useEffect(() => {
    hydrateLanguage();
  }, [hydrateLanguage]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <FullscreenMenu />
    </>
  );
}
