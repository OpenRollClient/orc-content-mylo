import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "036",
  name: {
    en: "Ballesta Franca",
    es: "Ballesta Franca",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Ballesta Franca gana + 2 a la fuerza y no puede ser bloqueado por aliados oponentes que tengan menor fuerza que él.",
  flavorText: "Sin honor para algunos, sin fracasos para otros.",
  behavior: [],
  deferredReason:
    "Compare the blocker's Force with the bearer's Force before allowing a block.",
  source: {
    recordId: 8765,
    torSlug: "ballesta_franca",
    catalogueName: "ballesta franca",
  },
} satisfies IMyloCardEntry;
