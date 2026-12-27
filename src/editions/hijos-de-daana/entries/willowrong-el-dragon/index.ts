import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "097",
  name: {
    en: "Willowrong el Dragon",
    es: "Willowrong el Dragon",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Willowrong, el Dragón es declarado atacante, todos los Aliados que lo acompañan ganan 1 a la fuerza.",
  flavorText:
    "Aún no es un Myrm, pero lo será, entonces conducirá a toda su raza contra sus enemigos: los humanos y los seres mágicos.",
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
    recordId: 8954,
    torSlug: "willowrong_el_dragon",
    catalogueName: "willowrong el dragon",
  },
} satisfies IMyloCardEntry;
