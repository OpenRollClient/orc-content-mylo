import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "077",
  name: {
    en: "Hestia",
    es: "Hestia",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Hestia esté en juego, en respuesta a pasar el daño en tu Mazo Castillo, tu oponente bota 3 cartas.",
  flavorText:
    "Mantiene el fuego sagrado, amante de las tradiciones, esposa de lo que es justo.",
  behavior: [
    {
      trigger: "damage-to-castle",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 3,
        },
      ],
    },
  ],
  source: {
    recordId: 1589,
    torSlug: "hestia",
    catalogueName: "hestia",
  },
} satisfies IMyloCardEntry;
