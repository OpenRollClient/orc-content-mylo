import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "076",
  name: {
    en: "Niña de la Suerte",
    es: "Niña de la Suerte",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Niña de la Suerte entra en juego, ambos jugadores toman la primera carta de su Mazo Castillo, las intercambian y pueden jugarlas sin pagar su coste. Si es un Oro, es colocado en la Reserva de Oro en cualquier fase de juego.",
  flavorText:
    "Del país de la magia, al palacio de un rey mortal, sus aventuras nos llenarán de goce y felicidad.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "exchange-top",
          amount: 1,
          freePlay: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 8933,
    torSlug: "nina_de_la_suerte",
    catalogueName: "nia de la suerte",
  },
} satisfies IMyloCardEntry;
