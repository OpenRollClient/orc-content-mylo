import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "198",
  name: {
    en: "Alkyon",
    es: "Alkyon",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Sólo por este turno, un Aliado que no puede atacar será declarado atacante.",
  flavorText:
    "Originalmente una bella princesa, transformada en ave por los egoístas señores de Olimpo.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            unableToAttack: 1,
            zones: ["Defense"],
          },
          allowAttack: 1,
          cardFlags: ["AttackOnEntry"],
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 1710,
    torSlug: "alkyon",
    catalogueName: "alkyon",
  },
} satisfies IMyloCardEntry;
