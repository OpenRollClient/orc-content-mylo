import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "041",
  name: {
    en: "Expulsion de Titanes",
    es: "Expulsion de Titanes",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: ["Unique"],
  rules: { flags: ["Unique"] },
  abilityFamilies: ["banish", "mill", "uniqueness"],
  abilityNotes: [],
  abilityTextEs: "Destierra un Aliado de raza Titán en juego.",
  flavorText:
    "Al centro de Tártaro fueron expulsados, para vivir como demonios. Zeus ha ganado su batalla.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          target: {
            side: "opposing",
            kindFlags: ["Ally"],
            area: "single",
            lineage: "none",
            flags: [],
          },
        },
        { kind: "mill-opponent", amount: 3, requireBanished: 1, banishedLineage: "titan" },
      ],
    },
  ],
  source: {
    recordId: 1553,
    torSlug: "expulsion-de-titanes",
    catalogueName: "expulsion de titanes",
  },
} satisfies IMyloCardEntry;
