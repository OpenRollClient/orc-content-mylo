import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "267",
  name: {
    en: "La Cabeza del Mal",
    es: "La Cabeza del Mal",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Un Aliado oponente de Raza Sombra pierde su habilidad y es desterrado. Roba 1 carta.",
  flavorText:
    "Debes cortar la cabeza de la serpiente para poder acabar con su veneno.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 0,
          target: {
            side: "opposing",
            area: "single",
            lineage: "shadow",
            flags: [],
          },
          duration: "turn",
        },
        {
          kind: "banish",
          amount: 0,
          target: {
            side: "opposing",
            area: "single",
            lineage: "shadow",
            flags: [],
          },
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  source: {
    recordId: 9124,
    torSlug: "la_cabeza_del_mal",
    catalogueName: "la cabeza del mal",
  },
} satisfies IMyloCardEntry;
