import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "305",
  name: {
    en: "Usar la Vision",
    es: "Usar la Vision",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mira las 5 primeras cartas del Mazo Castillo, oponente y devuélvelas en el orden que quieras.",
  flavorText:
    "Veo un ejército de mil hombres, hijos de hierro, uno de ellos usan la armadura de Aquiles y responde al nombre de Alejandro. Ellos pondrán fin a la era de los Dorios y sus crueles lacayos.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "look-and-reorder",
          amount: 5,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Castle"],
            kindFlags: ["Any"],
          },
          fromZones: ["Castle"],
          placement: "castle-top",
        },
      ],
    },
  ],
  source: {
    recordId: 9292,
    torSlug: "usar_la_vision",
    catalogueName: "usar la vision",
  },
} satisfies IMyloCardEntry;
