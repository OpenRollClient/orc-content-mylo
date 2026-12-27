import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "082",
  name: {
    en: "Loth",
    es: "Loth",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["restrict-actions"],
  abilityNotes: [
    "If Loth is your only declared attacker, prohibit all Talisman plays through turn end.",
  ],
  abilityTextEs:
    "Si Loth es tu único Aliado declarado atacante, no se pueden jugar Talismanes hasta el final del turno.",
  flavorText:
    "El viejo rey muere en la soledad de su habitación, pero la muerte tarda mucho más que los engaños de su mujer.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "restrict-action",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
          restrictionFlags: ["NoTalismans"],
        },
      ],
      condition: {
        kind: "max-zone-count",
        count: 1,
        kindFlags: ["Ally"],
        zones: ["Attack"],
        side: "own",
      },
    },
  ],
  source: {
    recordId: 1358,
    torSlug: "loth",
    catalogueName: "loth",
    unityArtworkId: 482,
  },
} satisfies IMyloCardEntry;
