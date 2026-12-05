import { create } from "zustand";

interface MenuStore {
  isOpen: boolean;
  isActive: boolean;
  pendingTarget: string | null;
  open: () => void;
  close: () => void;
  toggle: () => void;
  setActive: (active: boolean) => void;
  setPendingTarget: (target: string | null) => void;
}

export const useMenuStore = create<MenuStore>((set) => ({
  isOpen: false,
  isActive: false,
  pendingTarget: null,
  open: () => set({ isOpen: true, isActive: true }),
  close: () => set({ isOpen: false }),
  toggle: () =>
    set((state) =>
      state.isOpen
        ? { isOpen: false }
        : { isOpen: true, isActive: true }
    ),
  setActive: (active) => set({ isActive: active }),
  setPendingTarget: (target) => set({ pendingTarget: target }),
}));
