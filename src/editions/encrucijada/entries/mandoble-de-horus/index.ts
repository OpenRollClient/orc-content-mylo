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
  behavior: [],
  deferredReason:
    "Requires locking bearer Force against modifiers and replacing bearer combat Castle damage with Banish instead of Graveyard mill.",
  source: {
    recordId: 9260,
    torSlug: "mandoble_de_horus",
    catalogueName: "mandoble de horus",
  },
} satisfies IMyloCardEntry;
