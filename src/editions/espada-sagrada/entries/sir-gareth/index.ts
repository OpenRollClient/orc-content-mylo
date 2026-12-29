import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "154",
  name: {
    en: "Sir Gareth",
    es: "Sir Gareth",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: ["Unblockable"],
  original: { kind: "ally", printedKeywords: [] },
  abilityFamilies: ["weapon-attachment", "resource-cost", "attack-or-block"],
  abilityNotes: [
    "LPB4-271. Unblockable. Gareth can wield any number of Weapons. Each Weapon costs 1 less Gold when played on him.",
  ],
  abilityTextEs: "Sir Gareth puede portar dos armas.",
  flavorText:
    "Sus intenciones no son altruistas, es cierto, pero sigue siendo un caballero importante en la corte.",
  rules: {
    flags: ["UnlimitedWeapons", "Unblockable"],
    costModifiers: [
      {
        side: "own",
        kindFlags: ["Weapon"],
        lineage: "none",
        amount: -1,
        equippingSource: 1,
      },
    ],
  },
  source: {
    recordId: 1430,
    torSlug: "sir-gareth",
    catalogueName: "sir gareth",
    unityArtworkId: 554,
  },
} satisfies IMyloCardEntry;
