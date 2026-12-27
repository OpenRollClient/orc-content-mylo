import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "002",
  name: {
    en: "Ptah",
    es: "Ptah",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 2,
  force: 4,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Ptah no puede ser declarado atacante. Cuando entra en juego, tu oponente elige 6 cartas de tu Cementerio y las barajas en tu Mazo Castillo.",
  flavorText:
    "El amo del eterno renacer, de la fuerza vital y del despertar del sol. Su secreto poder no podrá ser contemplado por ser alguno.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 6,
          toZone: "castle",
          placement: "castle-shuffle",
          opponentChooses: 1,
          maxCount: 6,
          fromZones: ["Graveyard"],
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            zones: ["Graveyard"],
          },
        },
      ],
    },
  ],
  rules: {
    flags: ["BlockOnly"],
  },
  source: {
    recordId: 1750,
    torSlug: "ptah",
    catalogueName: "ptah",
  },
} satisfies IMyloCardEntry;
