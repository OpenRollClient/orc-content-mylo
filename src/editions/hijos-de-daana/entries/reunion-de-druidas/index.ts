import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "205",
  name: {
    en: "Reunion de Druidas",
    es: "Reunion de Druidas",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Puedes buscar a Vincegeratorix en tu Mazo Castillo y ponerlo en tu Mano.",
  flavorText:
    "Todos saben que el tiempo se acaba: hermanos míos alguien ha de proteger a nuestra gente… ¡Dincegeratorix! Exclamó Averie, la asamblea ya había terminado.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Castle"],
            kindFlags: ["Ally"],
            cardNameKey: "vincegeratorix",
          },
          fromZones: ["Castle"],
          toZone: "hand",
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9062,
    torSlug: "reunion_de_druidas",
    catalogueName: "reunion de druidas",
  },
} satisfies IMyloCardEntry;
