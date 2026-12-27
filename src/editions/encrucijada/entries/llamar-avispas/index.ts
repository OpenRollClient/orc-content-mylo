import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "344",
  name: {
    en: "Llamar Avispas",
    es: "Llamar Avispas",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Tus Aliados de raza Sacerdote no pueden ser afectados por habilidades oponentes hasta la Fase Final.",
  flavorText:
    "Las hijas de Nubia son violentas, no perdonarán a quienes se opongan al gran As, seguidor de Seth.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "priest",
            flags: [],
          },
          duration: "turn",
          protectionFlags: ["ImmuneOpposingEffects"],
        },
      ],
    },
  ],
  source: {
    recordId: 9331,
    torSlug: "llamar_avispas",
    catalogueName: "llamar avispas",
  },
} satisfies IMyloCardEntry;
