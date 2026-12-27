import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "126",
  name: {
    en: "Rechazar la Sombra",
    es: "Rechazar la Sombra",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Anula una carta que descarte cartas de tu Mano.",
  flavorText:
    "No dejes que caiga sobre ti ese pesar, que la noche no absorba tu vida. La vida debe prevalecer sobre las oscuras voces de Apophis.",
  behavior: [],
  deferredReason:
    "Requires filtering CounterPlay strictly to opposing cards that discard from controller Hand.",
  source: {
    recordId: 1874,
    torSlug: "rechazar-la-sombra",
    catalogueName: "rechazar la sombra",
  },
} satisfies IMyloCardEntry;
