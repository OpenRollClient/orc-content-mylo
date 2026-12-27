import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "049",
  name: {
    en: "Piedra del Destino",
    es: "Piedra del Destino",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Un Aliado gana 2 a la fuerza y es indesterrable, permanentemente.",
  flavorText:
    "Todo lo que toca esta piedra será inmutable, irrompible…eterno.º",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "permanent",
        },
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "permanent",
          cardFlags: ["Unbanishable"],
        },
      ],
    },
  ],
  source: {
    recordId: 8906,
    torSlug: "piedra_del_destino",
    catalogueName: "piedra del destino",
  },
} satisfies IMyloCardEntry;
