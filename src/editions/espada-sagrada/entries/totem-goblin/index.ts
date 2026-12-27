import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "134",
  name: {
    en: "Goblin Totem",
    es: "Tótem Goblin",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["resource-cost", "mill"],
  abilityNotes: [
    "During your vigil, once per turn optionally pay 3 Gold to mill 3 from the opposing Castle.",
  ],
  abilityTextEs:
    "En tu fase de vigilia y una vez por turno, puedes pagar 3 de oro para que tu oponente bote 3 cartas.",
  flavorText:
    "Miles de bichos verdes se reúnen alrededor de la piedra, cantan alabanzas y murmuran a sus dioses.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 3,
      operations: [
        {
          kind: "mill-opponent",
          amount: 3,
        },
      ],
    },
  ],
  source: {
    recordId: 1410,
    torSlug: "totem-goblin",
    catalogueName: "totem goblin",
    unityArtworkId: 534,
  },
} satisfies IMyloCardEntry;
