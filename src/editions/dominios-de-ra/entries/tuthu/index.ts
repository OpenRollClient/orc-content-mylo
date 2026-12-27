import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "036",
  name: {
    en: "Tuthu",
    es: "Tuthu",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "royal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Tuthu entre o salga del juego, tu oponente debe botar tantas cartas como fuerza tenga Tuthu.",
  flavorText:
    '"El doblemente malvado". Sí, un nombre concentra todo tu poder, no lo pierdas. La magia es todo, sólo los hombres pequeños se conforman con una vida de riquezas y comodidades.',
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 0,
          dynamicAmount: "self-force",
        },
      ],
    },
    {
      trigger: "leave",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 0,
          dynamicAmount: "self-force",
        },
      ],
    },
  ],
  source: {
    recordId: 1784,
    torSlug: "tuthu",
    catalogueName: "tuthu",
  },
} satisfies IMyloCardEntry;
