import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "049",
  name: {
    en: "Leonor de Aquitania",
    es: "Leonor de Aquitania",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Cuando Leonor de Aquitania entra en juego, roba 1 carta.",
  flavorText:
    "Soñadora, la princesa ve en las cruzadas su única esperanza de libertad.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  source: {
    recordId: 8778,
    torSlug: "leonor_de_aquitania",
    catalogueName: "leonor de aquitania",
  },
} satisfies IMyloCardEntry;
