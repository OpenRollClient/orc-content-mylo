import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "098",
  name: {
    en: "Conjurer Drake",
    es: "Draco Conjurador",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["search", "move-or-reorder"],
  abilityNotes: [
    "On entry, optionally find a normal Gold in your Castle and move it to hand.",
  ],
  abilityTextEs:
    "Cuando Draco Conjurador entra en juego, puedes buscar un oro normal en tu mazo castillo y ponerlo en tu mano.",
  flavorText:
    "La leyenda dice que nació de un hechizo muy poderoso, pero este dragón es mudo, igual como el tesoro que protege.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold", "BlankGoldOnly"],
            zones: ["Castle"],
            kindFlags: ["Gold"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1374,
    torSlug: "draco-conjurador",
    catalogueName: "draco conjurador",
    unityArtworkId: 498,
  },
} satisfies IMyloCardEntry;
