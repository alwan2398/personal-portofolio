import { create } from "zustand";

interface TransitionStore {
  isTransitioning: boolean;
  setTransitioning: (transitioning: boolean) => void;
}

export const useTransitionStore = create<TransitionStore>((set) => ({
  isTransitioning: false,
  setTransitioning: (isTransitioning) => set({ isTransitioning }),
}));
