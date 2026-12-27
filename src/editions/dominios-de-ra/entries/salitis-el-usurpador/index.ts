import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "163",
  name: {
    en: "Salitis el Usurpador",
    es: "Salitis el Usurpador",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Salitis el Usurpador entra en juego, baraja todos tus demás Aliados de raza Faraón. Mientras Salitis esté en juego, los Aliados de raza Faraón y Sacerdote pierden 1 a la fuerza.",
  flavorText:
    "Herkus entraron por el norte, controlando, bebiendo del imperio. Su dinastía duró casi cien años, permitiendo a los asiáticos apropiarse de muchas riquezas de Egipto.",
  rules: {
    forceModifiers: [
      {
        condition: "all-lineage",
        amount: -1,
        lineage: "pharaoh",
      },
      {
        condition: "all-lineage",
        amount: -1,
        lineage: "priest",
      },
    ],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "pharaoh",
            flags: ["ExcludeSelf"],
          },
          fromZones: ["InPlay"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
    },
  ],
  source: {
    recordId: 1911,
    torSlug: "salitis-el-usurpador",
    catalogueName: "salitis el usurpador",
  },
} satisfies IMyloCardEntry;
