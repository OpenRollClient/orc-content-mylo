import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "213",
  name: {
    en: "Totem of Dawn",
    es: "Tótem del Alba",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["mill"],
  abilityNotes: [
    "AES-350. Mill two opposing Castle cards whenever another Totem enters on your side.",
  ],
  abilityTextEs:
    "Mientras Tótem del Alba esté en juego, cada vez que bajes un Tótem, tu oponente debe botar 1 carta.",
  flavorText: "Cada vez que sale el sol, un nuevo mundo es inventado.",
  behavior: [
    {
      trigger: "other-enters",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
      triggerFilter: { side: "own", kindFlags: ["Totem"] },
    },
  ],
  original: {
    kind: "weapon",
    printedKeywords: [],
  },
  source: {
    recordId: 1489,
    torSlug: "totem-del-alba",
    catalogueName: "totem del alba",
    unityArtworkId: 613,
  },
} satisfies IMyloCardEntry;
