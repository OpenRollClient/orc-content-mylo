import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "008",
  name: {
    en: "Jerusalen",
    es: "Jerusalen",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 6,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Jerusalén esté en juego, los jugadores se saltan la Fase de Agrupación.",
  flavorText:
    "Lágrimas corren por mis ojos, bella Jerusalén, ¿cuántos perecieron sólo por verte?.",
  rules: {
    restrictions: [
      {
        side: "any",
        flags: ["NoRegroup"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 8737,
    torSlug: "jerusalen",
    catalogueName: "jerusalen",
  },
} satisfies IMyloCardEntry;
