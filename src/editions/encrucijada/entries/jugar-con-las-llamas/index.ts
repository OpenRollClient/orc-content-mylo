import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "263",
  name: {
    en: "Jugar con las Llamas",
    es: "Jugar con las Llamas",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "No se puede buscar cartas en cualquier Mazo Castillo por el resto del juego.",
  flavorText:
    "El fuego no me quema, ni me daña,soy el h¡jo de la luna y la niebla. Hermano del Nilo y el Tigris, amo de los elementos.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "restrict-action",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "permanent",
          restrictionFlags: ["NoSearch"],
        },
      ],
    },
  ],
  source: {
    recordId: 9250,
    torSlug: "jugar_con_las_llamas",
    catalogueName: "jugar con las llamas",
  },
} satisfies IMyloCardEntry;
