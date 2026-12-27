import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "193",
  name: {
    en: "Duelo en el Desierto",
    es: "Duelo en el Desierto",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, juega Duelo en el Desierto para que todos tus Aliados de raza Faraón sean Imbloqueables hasta la Fase Final.",
  flavorText:
    "Los Medjay eran menos, pero nadie pudo con ellos, ese día hasta Apophis hubiese temblado de miedo.",
  rules: {
    flags: ["VigilOnly"],
  },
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
            lineage: "pharaoh",
            flags: [],
          },
          duration: "turn",
          cardFlags: ["Unblockable"],
        },
      ],
    },
  ],
  source: {
    recordId: 1941,
    torSlug: "duelo-en-el-desierto",
    catalogueName: "duelo en el desierto",
  },
} satisfies IMyloCardEntry;
