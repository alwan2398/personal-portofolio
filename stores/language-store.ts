import { create } from "zustand";
import { DEFAULT_LANGUAGE, STORAGE_KEYS, type Language } from "@/constant";

interface LanguageStore {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  hydrateLanguage: () => void;
}

function isSupportedLanguage(value: string | null): value is Language {
  return value === "id" || value === "en";
}

function readStoredLanguage(): Language | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEYS.language);
    return isSupportedLanguage(stored) ? stored : null;
  } catch {
    return null;
  }
}

function writeStoredLanguage(language: Language) {
  try {
    window.localStorage.setItem(STORAGE_KEYS.language, language);
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

export const useLanguageStore = create<LanguageStore>((set) => ({
  language: DEFAULT_LANGUAGE,
  setLanguage: (language) => {
    writeStoredLanguage(language);
    set({ language });
  },
  toggleLanguage: () =>
    set((state) => {
      const next: Language = state.language === "id" ? "en" : "id";
      writeStoredLanguage(next);
      return { language: next };
    }),
  hydrateLanguage: () => {
    const stored = readStoredLanguage();
    if (stored) {
      set({ language: stored });
    }
  },
}));
