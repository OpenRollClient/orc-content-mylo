import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "021",
  name: {
    en: "Paris",
    es: "Paris",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "royal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En Guerra de Talismánes, si Paris es declarado atacante, todos los Aliados que lo acompañan ganan 1 a la fuerza hasta el final del turno.",
  flavorText:
    "El joven heroe inspira a su pueblo, tiempos de guerra se aproximan.",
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
    recordId: 1533,
    torSlug: "paris",
    catalogueName: "paris",
  },
} satisfies IMyloCardEntry;
