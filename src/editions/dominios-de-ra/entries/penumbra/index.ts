import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "108",
  name: {
    en: "Penumbra",
    es: "Penumbra",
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
    "Cuando Penumbra entra en juego, puedes subir un Aliado de fuerza 3 o menos a la Mano de tu oponente.",
  flavorText:
    "Mi hermano mata como un demonio, yo voy más lenta, y sutilmente. Si quieres mis servicios búscame en el templo de Seth, y te entregaré la noche cuando salga el sol.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          maxTargetForce: 3,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
          fromZones: ["InPlay"],
          toZone: "hand",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1856,
    torSlug: "penumbra",
    catalogueName: "penumbra",
  },
} satisfies IMyloCardEntry;
