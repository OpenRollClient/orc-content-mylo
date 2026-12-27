import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "348",
  name: {
    en: "Llamar al Gran Canibal",
    es: "Llamar al Gran Canibal",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Baraja un Aliado de raza Eterno.",
  flavorText:
    "El viento del sur puede cortar tu carne. No dudes, no todos los demonios están en el inframundo.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "eternal",
            flags: [],
          },
          fromZones: ["InPlay"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
    },
  ],
  source: {
    recordId: 9335,
    torSlug: "llamar_al_gran_canibal",
    catalogueName: "llamar al gran canibal",
  },
} satisfies IMyloCardEntry;
