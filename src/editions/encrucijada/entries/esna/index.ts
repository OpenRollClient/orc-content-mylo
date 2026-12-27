import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "359",
  name: {
    en: "Esna",
    es: "Esna",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Siempre que juegues una carta de Aliado, puedes robar una carta.",
  flavorText:
    "Dedicado a los grandes dioses de Egipto, nadie negará el legado dejado por sus seguidores. Sus huellas son heridas en nuestra memoria.",
  behavior: [
    {
      trigger: "own-play",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      optional: 1,
      triggerFilter: {
        kindFlags: ["Ally"],
      },
    },
  ],
  source: {
    recordId: 9346,
    torSlug: "esna",
    catalogueName: "esna",
  },
} satisfies IMyloCardEntry;
