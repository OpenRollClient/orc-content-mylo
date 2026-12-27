import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "177",
  name: {
    en: "Phorkys",
    es: "Phorkys",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Puedes destruir a Phorkys, para que los Aliados oponentes pierdan 1 a la fuerza hasta el final del turno.",
  flavorText:
    "Poderoso demonio, capaz de cegar la vida de cien hombres de un solo golpe.",
  behavior: [
    {
      trigger: "activate",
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
          duration: "turn",
        },
      ],
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1689,
    torSlug: "phorkys",
    catalogueName: "phorkys",
  },
} satisfies IMyloCardEntry;
