import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "288",
  name: {
    en: "Airlea",
    es: "Airlea",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Airlea entra en juego, puedes barajar hasta 4 cartas de Tótem de tu Cementerio en tu Mazo Castillo.",
  flavorText:
    "Estás muy lejos de Macedonia dulce princesa, sé que amas a tu diosas, ¿pero no sabes que peregrinar sola es peligroso?.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 4,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Graveyard"],
            kindFlags: ["Totem"],
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          minCount: 0,
          maxCount: 4,
          optional: 1,
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 9275,
    torSlug: "airlea",
    catalogueName: "airlea",
  },
} satisfies IMyloCardEntry;
