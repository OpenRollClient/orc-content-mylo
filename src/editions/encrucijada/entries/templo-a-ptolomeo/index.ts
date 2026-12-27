import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "356",
  name: {
    en: "Templo a Ptolomeo",
    es: "Templo a Ptolomeo",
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
    "En tu Fase de Vigilia, puedes destruir Templo de Ptolomeo y descartar tu Mano para robar 3 cartas.",
  flavorText:
    "El griego conquistó el corazón de un pueblo, ahora será adoptado como amo del mundo intelectual, así como espiritual del mundo entero.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "discard-cards",
          amount: 50,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
        },
        {
          kind: "draw",
          amount: 3,
          fromZones: "castle",
        },
      ],
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
      optional: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 9343,
    torSlug: "templo_a_ptolomeo",
    catalogueName: "templo a ptolomeo",
  },
} satisfies IMyloCardEntry;
