import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "086",
  name: {
    en: "Cernunnos",
    es: "Cernunnos",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cernunnos sólo puede ser bloqueado por Aliados de frecuencia Vasallo.",
  flavorText:
    "El dios de los bosques enseñará la agricultura a los hombres, y los protegerá de la oscuridad de la noche.",
  behavior: [],
  deferredReason:
    "Needs rarity-gated blocking restriction allowing only Vassal-rarity Allies to block Cernunnos.",
  source: {
    recordId: 8943,
    torSlug: "cernunnos",
    catalogueName: "cernunnos",
  },
} satisfies IMyloCardEntry;
