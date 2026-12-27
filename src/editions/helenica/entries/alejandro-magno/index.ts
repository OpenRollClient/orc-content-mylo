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
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de vigilia, puedes pagar 4 de oro para que un Aliado oponente en juego pase a tu Línea de Defensa. Mientras permanezca en juego, ese Aliado oponente se considera como uno de tus Aliados.",
  flavorText:
    "Un hombre puede dominar un imperio, tan sólo debe escuchar el canto de su alma, y tener a las fortunas de su lado.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 4,
      operations: [
        {
          kind: "steal-control",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "permanent",
        },
      ],
      usesPerTurn: 10,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1534,
    torSlug: "alejandro-magno",
    catalogueName: "alejandro magno",
  },
} satisfies IMyloCardEntry;
