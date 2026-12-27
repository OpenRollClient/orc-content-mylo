import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "007",
  name: {
    en: "Lugh",
    es: "Lugh",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "royal",
  cost: 4,
  force: 4,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Lugh entra en juego, puedes poner todas las cartas del Cementerio de tu oponente en su Zona de Destierro. Carta única.",
  flavorText:
    "Barrerá las sombras, como se barre a la escoria, su espada cortará todos los brazos del mal.",
  rules: {
    flags: ["Unique"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 0,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Graveyard"],
          },
          fromZones: ["Graveyard"],
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 8864,
    torSlug: "lugh",
    catalogueName: "lugh",
  },
} satisfies IMyloCardEntry;
