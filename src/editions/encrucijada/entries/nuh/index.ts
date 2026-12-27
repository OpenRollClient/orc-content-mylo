import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "249",
  name: {
    en: "Nuh",
    es: "Nuh",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes buscar un Arma en tu Mazo Castillo o Cementerio y ponerla en un Aliado que esté en tu Línea de Defensa sin pagar su coste.",
  flavorText:
    "Tebas tenía su ritmo, su razón de ser, pero Alejandría es el hogar de quienes queremos aprender, no seré un simple Sacerdote, algún día me llamarán sabio.",
  behavior: [
    {
      trigger: "activate",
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
            zones: ["Castle", "Graveyard"],
            kindFlags: ["Weapon"],
          },
          fromZones: ["Castle", "Graveyard"],
          toZone: "attached",
          placement: "free-play",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 9236,
    torSlug: "nuh",
    catalogueName: "nuh",
  },
} satisfies IMyloCardEntry;
