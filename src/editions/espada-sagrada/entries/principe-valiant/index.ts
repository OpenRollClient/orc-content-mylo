import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "008",
  name: {
    en: "Prince Valiant",
    es: "Príncipe Valiant",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "royal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["destroy", "attack-or-block"],
  abilityNotes: [
    "During the Talisman war, optionally destroy Valiant to make your Knights unblockable through turn end.",
  ],
  abilityTextEs:
    "En guerra de Talismanes, puedes destruir Príncipe Valiant para que tus Caballeros sean imbloqueables hasta el final del turno.",
  flavorText:
    "Él llegó para ser un caballero, pero se iría siendo un hombre, siendo un rey.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "knight",
            flags: [],
          },
          duration: "turn",
          cardFlags: ["Unblockable"],
        },
      ],
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
      optional: 1,
      condition: {
        kind: "during-combat",
      },
    },
  ],
  source: {
    recordId: 1284,
    torSlug: "principe-valiant",
    catalogueName: "principe valiant",
    unityArtworkId: 408,
  },
} satisfies IMyloCardEntry;
