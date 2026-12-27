import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "292",
  name: {
    en: "Hombre Vacio",
    es: "Hombre Vacio",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Hombre Vacío entra en juego, todos los Aliados pierden su Raza hasta la Fase Final.",
  flavorText:
    "Nada me llena, mi alma está repleta de monstruos, pero no es suficiente, ¿me darías la tuya?.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "change-kind-or-lineage",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
          newLineage: "none",
        },
      ],
    },
  ],
  source: {
    recordId: 9149,
    torSlug: "hombre_vacio",
    catalogueName: "hombre vacio",
  },
} satisfies IMyloCardEntry;
