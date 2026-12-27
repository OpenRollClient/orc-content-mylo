import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "016",
  name: {
    en: "Dragon Oscuro",
    es: "Dragon Oscuro",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Dragón Oscuro es declarado atacante, los Aliados que lo acompañen ganan 1 a la fuerza.",
  flavorText:
    "Los Galos han invocado su poder y les ayuda en batalla, pero no podrá detener la furia del imperio.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["RequiresAttacking", "ExcludeSelf"],
            zones: ["Attack"],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 8809,
    torSlug: "dragon_oscuro",
    catalogueName: "dragon oscuro",
  },
} satisfies IMyloCardEntry;
