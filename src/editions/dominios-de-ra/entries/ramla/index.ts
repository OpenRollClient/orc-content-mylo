import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "106",
  name: {
    en: "Ramla",
    es: "Ramla",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "courtier",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Ramla entra en juego, si tienes dos o más Aliados de raza Sacerdote, puedes mostrar las tres primeras cartas de tu Mazo Castillo. Si hay uno o más cartas de Tótem entre esas cartas, puedes jugar uno de ellos sin pagar su coste. Las otras cartas son desterrados. si no hay Tótem las cartas son barajadas.",
  flavorText:
    "Tu serás grande un día, lo veo en el fututo, tu espada brillará en el firmamento. Yo estaré ahí, seguirá, firme, para enfrentarte, hermana mía.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "top-n-branch",
          amount: 3,
          target: {
            side: "own",
            area: "all",
            flags: [],
            lineage: "none",
            kindFlags: ["Totem"],
          },
          matchZone: "support",
          matchPlacement: "free-play",
          maxCount: 1,
          optional: 1,
          missZone: "banished",
          noMatchZone: "castle",
          noMatchPlacement: "castle-shuffle",
          condition: {
            kind: "min-own-lineage-in-play",
            lineage: "priest",
            count: 2,
          },
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1854,
    torSlug: "ramla",
    catalogueName: "ramla",
  },
} satisfies IMyloCardEntry;
