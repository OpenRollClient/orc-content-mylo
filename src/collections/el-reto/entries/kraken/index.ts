import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "151",
  name: {
    en: "Kraken",
    es: "Kraken",
  },
  kind: "ally",
  lineage: "dragon",
  cost: 4,
  force: 4,
  rarity: "vassal",
  printedKeywords: [],
  abilityFamilies: ["modify-force", "destroy", "protection"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        { kind: "increase-own-force", amount: 1, dynamicAmount: "self-force", duration: "turn" },
      ],
    },
    {
      trigger: "response-play",
      goldCost: 0,
      responseTriggers: ["banish", "shuffle"],
      responseSelfOnly: 1,
      unlimitedUses: 1,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          asCost: 1,
          target: {
            side: "own",
            area: "single",
            flags: ["ExcludeSelf"],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
        { kind: "prevent-effect", amount: 0, preventKind: "departure", requireDestroyed: 1 },
      ],
    },
  ],
  source: {
    legacyId: "kraken_el_reto",
    catalogueName: "KRAKEN",
  },
} satisfies IMyloLocalCardEntry;
