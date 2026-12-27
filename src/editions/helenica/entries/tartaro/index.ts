import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "068",
  name: {
    en: "Tartaro",
    es: "Tartaro",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, paga 4 de oro y destierra un Aliado en juego.",
  flavorText:
    "Un lugar siniestro donde cada uno pagará sus culpas, la canción de los muertos será alguna vez tu canción.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 4,
      operations: [
        {
          kind: "banish",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
          },
        },
      ],
      usesPerTurn: 10,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1580,
    torSlug: "tartaro",
    catalogueName: "tartaro",
  },
} satisfies IMyloCardEntry;
