import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "308",
  name: {
    en: "La Caida",
    es: "La Caida",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Juega La Caída para desterrar un Tótem en juego.",
  flavorText:
    "El muro de Adriano ha sido violado, los bárbaros amenazan las tierras del sur.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 0,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Support"],
            kindFlags: ["Totem"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9165,
    torSlug: "la_caida",
    catalogueName: "la caida",
  },
} satisfies IMyloCardEntry;
