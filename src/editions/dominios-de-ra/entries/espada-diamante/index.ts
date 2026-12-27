import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "065",
  name: {
    en: "Espada Diamante",
    es: "Espada Diamante",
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
    "El portador gana 2 a la fuerza. En respuesta a que el portador de Espada Diamante sea bloqueado, tu oponente bota tantas cartas como fuerza tenga este Aliado.",
  flavorText:
    "Mi hoja la corta todo hermana mayor. Estoy a tu servicio, al igual que mi padre lo estuvo antes que yo. Seré el soldado más eficiente, y el amante más fiel.",
  rules: {
    forceModifiers: [
      {
        amount: 2,
        condition: "bearer",
        lineage: "none",
      },
    ],
  },
  behavior: [
    {
      trigger: "bearer-was-blocked",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
          dynamicAmount: "bearer-force",
        },
      ],
    },
  ],
  source: {
    recordId: 1813,
    torSlug: "espada-diamante",
    catalogueName: "espada diamante",
  },
} satisfies IMyloCardEntry;
