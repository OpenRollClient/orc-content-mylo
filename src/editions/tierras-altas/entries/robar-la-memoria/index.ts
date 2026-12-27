import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "302",
  name: {
    en: "Robar la Memoria",
    es: "Robar la Memoria",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes copiar la habilidad de un Talismán del Cementerio oponente y jugarlo sin pagar su coste.",
  flavorText:
    "Hijo de la luz, debes darme tus recuerdos, es tiempo que le des tu poder a un señor de las sombras.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "invoke-ability",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Talisman"],
            zones: ["Graveyard"],
          },
          select: 1,
          freePlay: 1,
          invokeTrigger: "enter",
          invokeCopy: 1,
        },
      ],
    },
  ],
  rules: {
    flags: ["VigilOnly"],
  },
  source: {
    recordId: 9159,
    torSlug: "robar_la_memoria",
    catalogueName: "robar la memoria",
  },
} satisfies IMyloCardEntry;
