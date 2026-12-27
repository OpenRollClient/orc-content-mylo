import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "331",
  name: {
    en: "Cailleac",
    es: "Cailleac",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Cailleac entra en juego, puedes barajar 2 aliados de Raza Sombra de tu cementerio en tu Mazo Castillo.",
  flavorText:
    "La Bruja llama a los espectros esta noche. Hasta los monstruos se esconden al oir su maligna risotada.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 2,
          target: {
            side: "own",
            area: "single",
            lineage: "shadow",
            flags: [],
            zones: ["Graveyard"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          minCount: 0,
          maxCount: 2,
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9188,
    torSlug: "cailleac",
    catalogueName: "cailleac",
  },
} satisfies IMyloCardEntry;
