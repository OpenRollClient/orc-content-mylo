import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "128",
  name: {
    en: "Barro Sanador",
    es: "Barro Sanador",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Asignación de Daño, juega Barro Sanador y destruye uno de tus Aliados para reducir todo el daño a 0.",
  flavorText:
    "Si tu alma sufre, el cuerpo lo pagará. Tranquila, el barro del Nilo te dará fuerza, y sanará tus heridas.",
  rules: {
    flags: ["BattleOnly"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
          },
        },
        {
          kind: "prevent-effect",
          amount: 0,
          duration: "combat",
          preventKind: "combat-damage",
        },
      ],
    },
  ],
  source: {
    recordId: 1876,
    torSlug: "barro-sanador",
    catalogueName: "barro sanador",
  },
} satisfies IMyloCardEntry;
