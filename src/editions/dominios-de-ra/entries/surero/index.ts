import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "172",
  name: {
    en: "Surero",
    es: "Surero",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "vassal",
  cost: 6,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Surero entra en juego, mira las 6 primeras cartas de tu Mazo Castillo. Puedes jugar un Aliado de raza Faraón que esté entre esas cartas sin pagar su coste. Luego debes barajar tu Mazo Castillo",
  flavorText:
    "Yo nunca he sabido donde acaba mi misión y empieza la del Faraón. Soy hermano de sangre de nuestro gobernante, pero conozco la otra cara del poder, los conspiradores no duermen, ¿cómo he de dormir yo?.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "top-n-branch",
          amount: 6,
          target: {
            side: "own",
            area: "all",
            lineage: "pharaoh",
            flags: [],
            kindFlags: ["Ally"],
          },
          minCount: 0,
          maxCount: 1,
          optional: 1,
          matchZone: "defense",
          matchPlacement: "free-play",
          missZone: "castle",
          missPlacement: "castle-shuffle",
        },
      ],
    },
  ],
  source: {
    recordId: 1920,
    torSlug: "surero",
    catalogueName: "surero",
  },
} satisfies IMyloCardEntry;
