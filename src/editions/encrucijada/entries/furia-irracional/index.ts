import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "310",
  name: {
    en: "Furia Irracional",
    es: "Furia Irracional",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Uno de tus Aliados gana 3 a la fuerza y es Indestructible por el resto del juego.",
  flavorText:
    "El Faraón estalló en ira, nadie podría escapar de su hoja, ni de su fuerza. Un hombre puede ser la peor máquina de guerra que la Tierra haya contemplado.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 3,
          target: {
            side: "own",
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
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "permanent",
          cardFlags: ["Indestructible"],
        },
      ],
    },
  ],
  source: {
    recordId: 9297,
    torSlug: "furia_irracional",
    catalogueName: "furia irracional",
  },
} satisfies IMyloCardEntry;
