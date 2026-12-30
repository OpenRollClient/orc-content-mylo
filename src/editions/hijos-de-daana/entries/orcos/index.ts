import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "092",
  name: {
    en: "Orcos",
    es: "Orcos",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "courtier",
  cost: 2,
  force: 2,
  printedKeywords: ["Unblockable", "Fury"],
  abilityFamilies: ["attack-or-block", "mill", "draw"],
  abilityNotes: [
    "Daana Anniversary. Unblockable immediate attacker. With two Shadows may mill one for a draw after Castle damage.",
  ],
  abilityTextEs: "Orcos es Imbloqueable.",
  flavorText: "Los Orcos recorren Europa, nada los detendrá, ni siquiera los valientes galos.",
  rules: { flags: ["AttackOnEntry", "Unblockable"] },
  behavior: [
    {
      trigger: "self-deals-castle-damage",
      goldCost: 0,
      optional: 1,
      condition: { kind: "min-own-lineage-in-play", lineage: "shadow", count: 2 },
      operations: [
        { kind: "mill-self", asCost: 1, amount: 1 },
        { kind: "draw", amount: 1, fromZones: "castle" },
      ],
    },
  ],
  source: {
    recordId: 8949,
    torSlug: "orcos",
    catalogueName: "orcos",
  },
} satisfies IMyloCardEntry;
