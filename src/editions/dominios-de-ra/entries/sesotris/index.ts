import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "089",
  name: {
    en: "Sesotris",
    es: "Sesotris",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "courtier",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Sesotris entra en juego, tus Aliados ganan 2 a la fuerza hasta la Fase Final. Si Sesotris sale del juego, puedes buscar en tu Mazo Castillo una carta Oro o Tótem y ponerla en tu Mano.",
  flavorText:
    "Olvidar la violencia en la que naciste, vencer a los demonios que atormentan tus sueños, aniquilar tus temores ocultos. Todo eso, y quizás seas digno de cruzar tu acero con el de los grandes héroes.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
      ],
    },
    {
      trigger: "leave",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Castle"],
            kindFlags: ["Gold", "Totem"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1837,
    torSlug: "sesotris",
    catalogueName: "sesotris",
  },
} satisfies IMyloCardEntry;
