import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "040",
  name: {
    en: "Templo de Jupiter",
    es: "Templo de Jupiter",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras tengas Templo de Júpiter en juego, tus Aliados declarados atacantes son indestructibles.",
  flavorText:
    "Júpiter confiere su poder a los poderosos, a los verdaderos hijos de Roma.",
  behavior: [
    {
      trigger: "start-of-combat",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["RequiresAttacking"],
            zones: ["Attack"],
          },
          duration: "combat",
          cardFlags: ["Indestructible"],
        },
      ],
    },
  ],
  source: {
    recordId: 8833,
    torSlug: "templo_de_jupiter",
    catalogueName: "templo de jupiter",
  },
} satisfies IMyloCardEntry;
