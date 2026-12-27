import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "344",
  name: {
    en: "Duelo Eterno",
    es: "Duelo Eterno",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Destrye un Aliado Indestructible de Raza Sombra.",
  flavorText:
    "Diez días duró el duelo entre Eric y el rey picto.Cuando terminó la batalla, no quedaban hombres que celebraran una victoria.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          select: 1,
          target: {
            side: "any",
            area: "single",
            flags: [],
            lineage: "shadow",
            kindFlags: ["Ally"],
            indestructibleOnly: 1,
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9201,
    torSlug: "duelo_eterno",
    catalogueName: "duelo eterno",
  },
} satisfies IMyloCardEntry;
