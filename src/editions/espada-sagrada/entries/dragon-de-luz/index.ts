import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "019",
  name: {
    en: "Dragon of Light",
    es: "Dragón de Luz",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "royal",
  cost: 5,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder", "attack-or-block"],
  abilityNotes: [
    "During Vigil once per turn, recycle three chosen cards from your Graveyard. This Dragon cannot attack that turn.",
  ],
  abilityTextEs:
    "Si Dragón de Luz no es declarado atacante, puedes tomar las 3 cartas superiores de tu cementerio y barajarlas con tu mazo castillo.",
  flavorText:
    "Desafiando al Gran Wyrm, un dragón a decidido educar en vez de destruir, guiar en vez de ser un tirano, el más noble de los dragones y quizás la única esperanza de paz con los humanos.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      usesPerTurn: 1,
      condition: { kind: "min-zone-count", side: "own", zones: ["Graveyard"], count: 3 },
      operations: [
        {
          kind: "search-zone",
          amount: 3,
          minCount: 3,
          maxCount: 3,
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            kindFlags: ["Any"],
            zones: ["Graveyard"],
          },
        },
        {
          kind: "grant-flags",
          amount: 1,
          duration: "turn",
          protectionFlags: ["CannotAttack"],
          target: { side: "own", area: "single", lineage: "none", flags: ["SelfOnly"] },
        },
      ],
    },
  ],
  original: {
    kind: "ally",
    printedKeywords: ["Light"],
  },
  source: {
    recordId: 1295,
    torSlug: "dragon-de-luz",
    catalogueName: "dragon de luz",
    unityArtworkId: 419,
  },
} satisfies IMyloCardEntry;
