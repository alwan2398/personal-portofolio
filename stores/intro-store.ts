import { create } from "zustand";

interface IntroStore {
  hasPlayed: boolean;
  markPlayed: () => void;
}

export const useIntroStore = create<IntroStore>((set) => ({
  hasPlayed: false,
  markPlayed: () => set({ hasPlayed: true }),
}));
