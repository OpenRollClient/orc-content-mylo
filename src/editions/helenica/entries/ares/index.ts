import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "012",
  name: {
    en: "Ares",
    es: "Ares",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block", "cancel-or-suppress", "resource-cost"],
  abilityNotes: [
    "Helénica Aniversario #063. Attack immediately. Pay two Gold once per turn during combat to cancel a rival attack or block.",
  ],
  abilityTextEs:
    "En Guerra de Talismánes, puedes pagar 3 de oro para cancelar el ataque o bloqueo oponente.",
  flavorText:
    "El dios de la guerra juega con sus mortales, mientras se levantan los perros de la guerra.",
  rules: { flags: ["AttackOnEntry"] },
  behavior: [
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "cancel-ability-or-attack",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          cancelDeclaration: 1,
        },
      ],
      condition: {
        kind: "during-combat",
      },
      usesPerTurn: 1,
    },
  ],
  source: {
    recordId: 1524,
    torSlug: "ares",
    catalogueName: "ares",
  },
} satisfies IMyloCardEntry;
