import { create } from "zustand";
import {
  DEFAULT_PARTS,
  type FinishId,
  type PartConfig,
  type PartId,
  type Preset,
} from "../data/options";

interface ConfiguratorState {
  selectedPart: PartId;
  parts: Record<PartId, PartConfig>;
  autoRotate: boolean;
  selectPart: (part: PartId) => void;
  setColor: (part: PartId, color: string) => void;
  setFinish: (part: PartId, finish: FinishId) => void;
  applyPreset: (preset: Preset) => void;
  toggleAutoRotate: () => void;
}

export const useConfiguratorStore = create<ConfiguratorState>((set) => ({
  selectedPart: "mesh",
  parts: DEFAULT_PARTS,
  autoRotate: false,

  selectPart: (part) => set({ selectedPart: part }),

  setColor: (part, color) =>
    set((state) => ({
      parts: { ...state.parts, [part]: { ...state.parts[part], color } },
    })),

  setFinish: (part, finish) =>
    set((state) => ({
      parts: { ...state.parts, [part]: { ...state.parts[part], finish } },
    })),

  applyPreset: (preset) => set({ parts: { ...preset.config } }),

  toggleAutoRotate: () =>
    set((state) => ({ autoRotate: !state.autoRotate })),
}));
