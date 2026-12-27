import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "076",
  name: {
    en: "Afrodita",
    es: "Afrodita",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, nombra un tipo de carta que no sea Talismán. A continuación, mira la primera carta de tu Mazo Castillo y, si es de ese tipo, ponla en juego sin pagar su coste. Si no lo es, barajala en tu Mazo Castillo",
  flavorText: "Amor, lujuria, deseo, tus palabras hacen más dulce este mundo.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 0,
          chooseKind: "choose-card-kind",
        },
        {
          kind: "top-n-branch",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["MatchChosenKind", "IncludeGold"],
            kindFlags: ["Gold", "Ally", "Weapon", "Totem"],
          },
          matchPlacement: "free-play",
          missZone: "castle",
          missPlacement: "castle-shuffle",
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1588,
    torSlug: "afrodita",
    catalogueName: "afrodita",
  },
} satisfies IMyloCardEntry;
