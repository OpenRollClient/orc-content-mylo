import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "014",
  name: {
    en: "Am-Heh",
    es: "Am-Heh",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 3,
  force: 4,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Juega a Am-Heh en la Línea de Defensa oponente. Mientras Am-Heh esté en juego tus demás Aliados pierden 2 a la fuerza.",
  flavorText:
    "Devoraré a miles, ni el perfume de los dioses, ni la piedad del hombre me detendrán. Simplemente soy tu destrucción, ¿lo aceptaste ya?.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "steal-control",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            flags: ["SelfOnly"],
            lineage: "none",
          },
          forOpponent: 1,
          duration: "permanent",
          toZone: "defense",
        },
      ],
    },
  ],
  rules: {
    forceModifiers: [
      {
        condition: "other-own-allies",
        amount: -2,
        lineage: "none",
      },
    ],
  },
  source: {
    recordId: 1762,
    torSlug: "am-heh",
    catalogueName: "am-heh",
  },
} satisfies IMyloCardEntry;
