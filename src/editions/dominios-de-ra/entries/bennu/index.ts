import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "184",
  name: {
    en: "Bennu",
    es: "Bennu",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes destruir a Bennu para tomar un Aliado de raza Sacerdote de coste 3 o menos de su Cementerio y ponerlo en juego sin pagar su coste.",
  flavorText:
    "¡Dios! ¡Dios! ¡Dios! ¡Oh Amón, grande de fuerza! ¿Mi sacrificio y rezos son inútiles? Ofrezco todo lo que puede encantar, oye mi grito y trae a mi amor otra vez a mí.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "priest",
            flags: ["ExcludeSelf"],
            zones: ["Graveyard"],
            kindFlags: ["Ally"],
            maxCost: 3,
          },
          fromZones: ["Graveyard"],
          toZone: "defense",
          placement: "free-play",
          minCount: 1,
          maxCount: 1,
        },
      ],
      usesPerTurn: 1,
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
    recordId: 1932,
    torSlug: "bennu",
    catalogueName: "bennu",
  },
} satisfies IMyloCardEntry;
