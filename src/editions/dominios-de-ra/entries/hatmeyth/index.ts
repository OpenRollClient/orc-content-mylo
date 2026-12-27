import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "205",
  name: {
    en: "Hatmeyth",
    es: "Hatmeyth",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Uno de tus Aliados no recibe daño en Batalla Mitológica.",
  flavorText:
    "Una arcana dama pez alimenta a la bella gente del delta, su deber fue cuidar a los antiguos egipcios.",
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
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
          protectionFlags: ["CannotBeDestroyedByCombat"],
        },
      ],
    },
  ],
  source: {
    recordId: 1953,
    torSlug: "hatmeyth",
    catalogueName: "hatmeyth",
  },
} satisfies IMyloCardEntry;
