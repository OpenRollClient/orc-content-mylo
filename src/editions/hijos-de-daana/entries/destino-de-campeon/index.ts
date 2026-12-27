import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "123",
  name: {
    en: "Destino de Campeon",
    es: "Destino de Campeon",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Cuchulain gana 2 a la fuerza permanente.",
  flavorText:
    "No importaba si eran diez, si eran veinte o eran mil, Cuchulain se levantará entre las espadas enemigas.",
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
            cardNameKey: "cuchulain",
          },
          duration: "permanent",
        },
      ],
    },
  ],
  source: {
    recordId: 8980,
    torSlug: "destino_de_campeon",
    catalogueName: "destino de campeon",
  },
} satisfies IMyloCardEntry;
