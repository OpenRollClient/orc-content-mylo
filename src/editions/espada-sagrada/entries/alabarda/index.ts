import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "220",
  name: {
    en: "Halberd",
    es: "Alabarda",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "banish", "modify-force"],
  abilityNotes: [
    "Banish the Halberd to give the bearer a permanent 2 Force bonus.",
  ],
  abilityTextEs:
    "Destierra a Alabarda, para que su portador gane + 2 a la fuerza permanentemente.",
  flavorText:
    "Permíteme cumplir con mi misión de honor, aunque sea con mi vida.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "increase-bearer-force",
          amount: 2,
          duration: "permanent",
        },
        {
          kind: "banish",
          amount: 0,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["AnyNonGold", "SelfOnly"],
            zones: ["Attached"],
            kindFlags: ["Weapon"],
          },
        },
      ],
      usesPerTurn: 1,
    },
  ],
  original: {
    kind: "totem",
    printedKeywords: [],
  },
  source: {
    recordId: 1496,
    torSlug: "alabarda",
    catalogueName: "alabarda",
    unityArtworkId: 620,
  },
} satisfies IMyloCardEntry;
