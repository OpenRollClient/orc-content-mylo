import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "093",
  name: {
    en: "Snow Dragon",
    es: "Dragón Nival",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "courtier",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["destroy"],
  abilityNotes: ["On entry, destroy all Allies with Force 2 or lower."],
  abilityTextEs:
    "Cuando Dragón Nival entra en juego, deben ser destruidos todos los Aliados de fuerza 2 o menos.",
  flavorText:
    "El solitario señor de las alturas, hermano de las alturas, hermano de las águilas y los lobos, tan sólo tiene un objetivo…defender su ancestral linaje, aunque para esto tenga que sacrificar su propia vida.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 0,
          maxTargetForce: 2,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1369,
    torSlug: "dragon-nival",
    catalogueName: "dragon nival",
    unityArtworkId: 493,
  },
} satisfies IMyloCardEntry;
