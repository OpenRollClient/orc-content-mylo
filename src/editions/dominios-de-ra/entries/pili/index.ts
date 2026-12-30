import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "109",
  name: {
    en: "Pili",
    es: "Pili",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: ["Ra #227. You may retrieve an Ally or Talisman from your Graveyard on entry."],
  abilityTextEs:
    "Cuando Pili entra en juego, puedes tomar una carta de Talismán de tu Cementerio y ponerla en tu Mano.",
  flavorText:
    "¿Mi vida es secundaria para ti, madre mía? Entonces dejaré el templo y me dedicaré a una vida errante. Mi magia será mi guía, mi alimento y mi fuerza.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Graveyard"],
            kindFlags: ["Ally", "Talisman"],
          },
          fromZones: ["Graveyard"],
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1857,
    torSlug: "pili",
    catalogueName: "pili",
  },
} satisfies IMyloCardEntry;
