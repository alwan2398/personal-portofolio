import { create } from "zustand";

interface MenuStore {
  isOpen: boolean;
  isActive: boolean;
  instantClose: boolean;
  pendingTarget: string | null;
  open: () => void;
  close: () => void;
  closeImmediately: () => void;
  toggle: () => void;
  setActive: (active: boolean) => void;
  setPendingTarget: (target: string | null) => void;
}

export const useMenuStore = create<MenuStore>((set) => ({
  isOpen: false,
  isActive: false,
  instantClose: false,
  pendingTarget: null,
  open: () => set({ isOpen: true, isActive: true, instantClose: false }),
  close: () => set({ isOpen: false, instantClose: false }),
  closeImmediately: () =>
    set({
      isOpen: false,
      isActive: false,
      instantClose: true,
      pendingTarget: null,
    }),
  toggle: () =>
    set((state) =>
      state.isOpen
        ? { isOpen: false, instantClose: false }
        : { isOpen: true, isActive: true, instantClose: false }
    ),
  setActive: (active) => set({ isActive: active }),
  setPendingTarget: (target) => set({ pendingTarget: target }),
}));
