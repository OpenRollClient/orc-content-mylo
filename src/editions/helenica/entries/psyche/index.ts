import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "171",
  name: {
    en: "Psyche",
    es: "Psyche",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Psyché entra en juego, puedes robar 2 cartas. Elige una de ellas y descarta la otra.",
  flavorText:
    "El alma humana, la esposa del amor, su castillo de cristal guarda sus hermosos secretos.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "top-n-branch",
          amount: 2,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            kindFlags: ["Any"],
          },
          minCount: 1,
          maxCount: 1,
          matchZone: "hand",
          missZone: "graveyard",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1683,
    torSlug: "psyche",
    catalogueName: "psyche",
  },
} satisfies IMyloCardEntry;
