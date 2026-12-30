import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "017",
  name: {
    en: "Aether Dragon",
    es: "Dragón de Éter",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "royal",
  cost: 4,
  force: 4,
  printedKeywords: ["Fury"],
  rules: { flags: ["AttackOnEntry"] },
  abilityFamilies: ["attack-or-block", "modify-force"],
  abilityNotes: [
    "Can attack immediately. When declared as attacker, reduce every opposing Ally's Force by 1 through turn end.",
  ],
  abilityTextEs:
    "Cuando Dragón de Eter es declarado atacante, todos los Aliados oponentes ganan - 1 a la fuerza hasta el final del turno.",
  flavorText:
    "Sus relámpagos iluminan el firmamento, recordándonos los tiempos en que el espacio solía ser suyo. Más que un dragón, un dios y más que un dios, un elemento.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: -1,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1293,
    torSlug: "dragon-de-eter",
    catalogueName: "dragon de eter",
    unityArtworkId: 417,
  },
} satisfies IMyloCardEntry;
