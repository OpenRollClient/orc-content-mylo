import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "062",
  name: {
    en: "Sakraham",
    es: "Sakraham",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Sakraham gana 2 a la fuerza yl es Imbloqueable. En respuesta a que el portador haga daño al Mazo Castillo oponente, puedes robar una carta.",
  flavorText:
    "Puedo cortar hasta tus suspiros con esta hoja. ¿impresionado? No has visto a mis hombres en acción, desconoces el poder de mi ira.",
  rules: {
    flags: ["BearerUnblockable"],
    forceModifiers: [
      {
        condition: "bearer",
        amount: 2,
        lineage: "none",
      },
    ],
  },
  behavior: [
    {
      trigger: "bearer-deals-castle-damage",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1810,
    torSlug: "sakraham",
    catalogueName: "sakraham",
  },
} satisfies IMyloCardEntry;
