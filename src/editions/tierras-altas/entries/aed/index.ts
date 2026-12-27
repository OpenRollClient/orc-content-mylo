import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "253",
  name: {
    en: "Aed",
    es: "Aed",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "royal",
  cost: 5,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Aed entra en juego, puedes subir a la Mano de tu oponente dos de sus Aliados.",
  flavorText:
    "El monarca irlandés intentó gobernar las tierras del norte, sin embargo cuatro fuertes enemigos le detuvieron. Debes aprender a esperar lo inesperable.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 2,
          select: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          toZone: "hand",
          fromZones: ["Defense", "Attack"],
          maxCount: 2,
          exactCount: 1,
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9110,
    torSlug: "aed",
    catalogueName: "aed",
  },
} satisfies IMyloCardEntry;
