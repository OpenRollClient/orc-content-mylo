import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "273",
  name: {
    en: "Mandoble de Horus",
    es: "Mandoble de Horus",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Mandoble de Horus no puede recibir modificadores de fuerza. El daño de combate hecho por el portador de Mandoble de Horus al Mazo Castillo oponente debe ser desterrado.",
  flavorText:
    "Te he dado esta arma para cegar al mal, debes estar seguro de que jamás la levantarás contra el pueblo.",
  rules: {
    bearer: {
      printedForceOnly: 1,
      banishDamage: 1,
    },
  },
  behavior: [],
  source: {
    recordId: 9260,
    torSlug: "mandoble_de_horus",
    catalogueName: "mandoble de horus",
  },
} satisfies IMyloCardEntry;
