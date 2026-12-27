import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "002",
  name: {
    en: "Queen Guinevere",
    es: "Reina Guinevere",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "royal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["search", "move-or-reorder", "generate-resource"],
  abilityNotes: [
    "On entry, optionally find a Knight in your Castle and move it to your hand.",
    "In your vigil phase, generate 2 Gold restricted to Weapons or 1 Gold restricted to Knights.",
  ],
  abilityTextEs:
    "Cuando Reina Guinivere entra en juego, puedes buscar un Caballero en tu mazo castillo y ponerlo en tu mano. En tu fase de vigilia, genera 2 para bajar armas o 1 para bajar Caballeros.",
  flavorText:
    "Ni el sol se compara con su belleza, y su corazón es justo como el oro. La reina es la joya más valiosa del reino.",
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
            lineage: "knight",
            flags: [],
            zones: ["Castle"],
            kindFlags: ["Ally"],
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
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            {
              label: "generate-2-weapons",
              operations: [
                {
                  kind: "generate-gold",
                  amount: 2,
                  duration: "turn",
                  goldMode: "virtual-pool",
                  restrictedKindFlags: ["Weapon"],
                },
              ],
            },
            {
              label: "generate-1-knights",
              operations: [
                {
                  kind: "generate-gold",
                  amount: 1,
                  duration: "turn",
                  goldMode: "virtual-pool",
                  restrictedKindFlags: ["Ally"],
                  restrictedLineage: "knight",
                },
              ],
            },
          ],
        },
      ],
      usesPerTurn: 1,
      optional: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1278,
    torSlug: "reina-guinivere",
    catalogueName: "reina guinivere",
    unityArtworkId: 402,
  },
} satisfies IMyloCardEntry;
