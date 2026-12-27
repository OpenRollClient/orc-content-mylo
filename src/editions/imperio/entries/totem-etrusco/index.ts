import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "041",
  name: {
    en: "Totem Etrusco",
    es: "Totem Etrusco",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras tengas Tótem Etrusco en juego, en tu Fase de Vigilia puedes pagar 3 de Oro para destruir cualquier carta oponente que no sea un Oro. En su Fase de Vigilia, tu oponente puede pagar 5 de Oro para destruir Tótem Etrusco.",
  flavorText:
    "Los Etruscos fueron los primeros gobernantes de Roma, hasta la rebelión de los Latinos.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 3,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: ["AnyNonGold"],
            lineage: "none",
            kindFlags: ["AnyNonGold"],
          },
        },
      ],
      condition: {
        kind: "during-vigil",
      },
      unlimitedUses: 1,
    },
    {
      trigger: "activate",
      goldCost: 5,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: ["SelfOnly", "AnyNonGold"],
            lineage: "none",
            kindFlags: ["Totem"],
          },
        },
      ],
      activator: "opposing",
      condition: {
        kind: "during-vigil",
      },
      unlimitedUses: 1,
    },
  ],
  source: {
    recordId: 8834,
    torSlug: "totem_etrusco",
    catalogueName: "totem etrusco",
  },
} satisfies IMyloCardEntry;
