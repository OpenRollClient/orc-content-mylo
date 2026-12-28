import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "064",
  name: {
    en: "Carro Real",
    es: "Carro Real",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force", "attack-or-block", "move-or-reorder", "mill"],
  abilityNotes: [
    "Toolkit 2026 32/32. Every bearer gains three Force and cannot be blocked.",
    "At Final, return this Weapon to its owner and mill two cards from its controller's Castle.",
  ],
  abilityTextEs:
    "El portador de Carro Real gana 2 a la fuerza. Si el portador es un Aliado de raza Faraón, gana 2 a la fuerza y es Imbloqueable.",
  flavorText:
    "Corre junto al viento, cazaré al león y al enemigo con la misma fiereza del rayo ¡Soy Tutmosis, rey de todo lo que se mueve!.",
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 3,
        lineage: "none",
        flags: ["GrantsUnblockable"],
      },
    ],
  },
  behavior: [
    {
      trigger: "each-end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: { side: "own", area: "single", lineage: "none", flags: ["SelfOnly"] },
          fromZones: ["Attached"],
          toZone: "hand",
        },
        { kind: "mill-self", amount: 2 },
      ],
    },
  ],
  source: {
    recordId: 1812,
    torSlug: "carro-real",
    catalogueName: "carro real",
  },
} satisfies IMyloCardEntry;
