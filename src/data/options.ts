// Datos ficticios del configurador: partes, colores, acabados, precios y presets.
// Los `PartId` coinciden con los nombres de material del modelo GLB.

export type PartId =
  | "mesh"
  | "laces"
  | "caps"
  | "inner"
  | "sole"
  | "stripes"
  | "band"
  | "patch";

export type FinishId = "matte" | "glossy" | "leather";

export interface PartOption {
  id: PartId;
  label: string;
}

export interface ColorOption {
  name: string;
  hex: string;
  priceDelta: number;
}

export interface FinishOption {
  id: FinishId;
  label: string;
  priceDelta: number;
  roughness: number;
  metalness: number;
}

export interface PartConfig {
  color: string;
  finish: FinishId;
}

export interface Preset {
  id: string;
  label: string;
  config: Record<PartId, PartConfig>;
}

export const BASE_PRICE = 110;

export const PARTS: PartOption[] = [
  { id: "mesh", label: "Cuerpo" },
  { id: "sole", label: "Suela" },
  { id: "laces", label: "Cordones" },
  { id: "inner", label: "Interior" },
  { id: "stripes", label: "Tiras" },
  { id: "caps", label: "Puntera" },
  { id: "band", label: "Talón" },
  { id: "patch", label: "Parche" },
];

export const COLORS: ColorOption[] = [
  { name: "Blanco hueso", hex: "#f2efe9", priceDelta: 0 },
  { name: "Negro carbón", hex: "#1b1b20", priceDelta: 0 },
  { name: "Gris humo", hex: "#7d7d88", priceDelta: 0 },
  { name: "Crema", hex: "#e3d5bb", priceDelta: 0 },
  { name: "Rojo racing", hex: "#d83a3a", priceDelta: 0 },
  { name: "Azul royal", hex: "#3457d5", priceDelta: 0 },
  { name: "Verde bosque", hex: "#2e7d5b", priceDelta: 0 },
  { name: "Naranja", hex: "#f07b2a", priceDelta: 4 },
  { name: "Rosa chicle", hex: "#f2a0c4", priceDelta: 4 },
  { name: "Violeta eléctrico", hex: "#7c4dff", priceDelta: 6 },
  { name: "Lima voltio", hex: "#d4ff3f", priceDelta: 6 },
  { name: "Dorado", hex: "#c9a227", priceDelta: 10 },
];

export const FINISHES: FinishOption[] = [
  { id: "matte", label: "Mate", priceDelta: 0, roughness: 0.85, metalness: 0 },
  { id: "glossy", label: "Brillante", priceDelta: 8, roughness: 0.12, metalness: 0.08 },
  { id: "leather", label: "Cuero", priceDelta: 15, roughness: 0.5, metalness: 0.02 },
];

const cfg = (color: string, finish: FinishId = "matte"): PartConfig => ({
  color,
  finish,
});

export const PRESETS: Preset[] = [
  {
    id: "clasico",
    label: "Clásico",
    config: {
      mesh: cfg("#f2efe9"),
      caps: cfg("#f2efe9"),
      laces: cfg("#f2efe9"),
      inner: cfg("#7d7d88"),
      sole: cfg("#e3d5bb"),
      stripes: cfg("#d83a3a"),
      band: cfg("#d83a3a", "leather"),
      patch: cfg("#1b1b20"),
    },
  },
  {
    id: "urbano",
    label: "Urbano",
    config: {
      mesh: cfg("#1b1b20"),
      caps: cfg("#7d7d88"),
      laces: cfg("#d4ff3f"),
      inner: cfg("#1b1b20"),
      sole: cfg("#f2efe9"),
      stripes: cfg("#d4ff3f", "glossy"),
      band: cfg("#1b1b20", "leather"),
      patch: cfg("#7d7d88"),
    },
  },
  {
    id: "neon",
    label: "Neón",
    config: {
      mesh: cfg("#7c4dff", "glossy"),
      caps: cfg("#1b1b20", "glossy"),
      laces: cfg("#f2a0c4"),
      inner: cfg("#1b1b20"),
      sole: cfg("#d4ff3f", "glossy"),
      stripes: cfg("#d4ff3f", "glossy"),
      band: cfg("#f2a0c4", "glossy"),
      patch: cfg("#1b1b20"),
    },
  },
];

export const DEFAULT_PARTS: Record<PartId, PartConfig> = PRESETS[0].config;

export function getColorOption(hex: string): ColorOption | undefined {
  return COLORS.find((color) => color.hex === hex);
}

export function getFinishOption(id: FinishId): FinishOption {
  const finish = FINISHES.find((item) => item.id === id);
  if (!finish) throw new Error(`Acabado desconocido: ${id}`);
  return finish;
}

export function computePrice(parts: Record<PartId, PartConfig>): number {
  const extras = Object.values(parts).reduce((total, part) => {
    const color = getColorOption(part.color);
    const finish = getFinishOption(part.finish);
    return total + (color?.priceDelta ?? 0) + finish.priceDelta;
  }, 0);
  return BASE_PRICE + extras;
}

export function formatPrice(value: number): string {
  return `$${value}`;
}
