import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "022",
  name: {
    en: "Alejandro Magno",
    es: "Alejandro Magno",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "royal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["temporary-control"],
  abilityNotes: [
    "LBPB25-08. Only one in play on your side. Optionally take an enemy Ally costing at most four on entry. It also counts as a Hero until it leaves play.",
  ],
  abilityTextEs:
    "En tu Fase de vigilia, puedes pagar 4 de oro para que un Aliado oponente en juego pase a tu Línea de Defensa. Mientras permanezca en juego, ese Aliado oponente se considera como uno de tus Aliados.",
  flavorText:
    "Un hombre puede dominar un imperio, tan sólo debe escuchar el canto de su alma, y tener a las fortunas de su lado.",
  rules: { auras: [{ side: "own", cardNameKey: "alejandro-magno", uniqueInPlay: 1 }] },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "steal-control",
          amount: 1,
          select: 1,
          optional: 1,
          minCount: 0,
          maxCount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            kindFlags: ["Ally"],
            maxCost: 4,
            flags: [],
          },
          duration: "permanent",
          newLineage: "hero",
        },
      ],
    },
  ],
  source: {
    recordId: 1534,
    torSlug: "alejandro-magno",
    catalogueName: "alejandro magno",
  },
} satisfies IMyloCardEntry;
