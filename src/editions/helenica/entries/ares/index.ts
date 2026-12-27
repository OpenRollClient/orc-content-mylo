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
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En Guerra de Talismánes, puedes pagar 3 de oro para cancelar el ataque o bloqueo oponente.",
  flavorText:
    "El dios de la guerra juega con sus mortales, mientras se levantan los perros de la guerra.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 3,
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
      unlimitedUses: 1,
    },
  ],
  source: {
    recordId: 1524,
    torSlug: "ares",
    catalogueName: "ares",
  },
} satisfies IMyloCardEntry;
