import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "039",
  name: {
    en: "Templo del Desierto",
    es: "Templo del Desierto",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Templo del Desierto esté en juego, sólo se puede declarar un aliado atacante por turno.",
  flavorText:
    "Dioses perdidos se esconden en estos templos, ¿podrán volver a esta realidad?.",
  rules: {
    restrictions: [
      {
        side: "any",
        flags: ["MaxOneAttacker"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 8768,
    torSlug: "templo_del_desierto",
    catalogueName: "templo del desierto",
  },
} satisfies IMyloCardEntry;
