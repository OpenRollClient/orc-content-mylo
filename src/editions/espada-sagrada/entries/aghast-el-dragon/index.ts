import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "161",
  name: {
    en: "Aghast the Dragon",
    es: "Aghast el Dragón",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "vassal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["search", "move-or-reorder"],
  abilityNotes: [
    "On entry, optionally find a Weapon in your Castle and move it to hand.",
  ],
  abilityTextEs:
    "Cuando Aghast, El Dragón, entra en juego, puedes buscar un arma en tu mazo castillo y ponerla en tu mano.",
  flavorText:
    "El hijo bastardo de la tierra y el infierno, despreciado por su raza, temido por sus enemigos.",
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
            flags: [],
            zones: ["Castle"],
            kindFlags: ["Weapon"],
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
    recordId: 1437,
    torSlug: "aghast-el-dragon",
    catalogueName: "aghast el dragon",
    unityArtworkId: 561,
  },
} satisfies IMyloCardEntry;
