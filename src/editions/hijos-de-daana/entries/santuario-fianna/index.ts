import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "220",
  name: {
    en: "Santuario Fianna",
    es: "Santuario Fianna",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Santuario de Fianna esté en juego los Aliados de raza Defensor no pueden ser declarados atacantes.",
  flavorText:
    "Los guerreros se sientan al fuego, sus historias han de contarnos, como lo hacían sus ancestros.",
  rules: {
    restrictions: [
      {
        side: "any",
        flags: ["NoAttack"],
        lineage: "defender",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9077,
    torSlug: "santuario_fianna",
    catalogueName: "santuario fianna",
  },
} satisfies IMyloCardEntry;
