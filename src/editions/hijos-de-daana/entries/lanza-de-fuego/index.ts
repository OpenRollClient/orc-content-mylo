import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "066",
  name: {
    en: "Lanza de Fuego",
    es: "Lanza de Fuego",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Lanza de Fuego sólo puede ser portada por Aliados de raza Desafiante. Si su portador es bloqueado, tu oponente debe botar 2 cartas.",
  flavorText:
    "La lanza de los Danaan atraviesa el cielo como meteoro de fuego. Destruyendo a sus malvados enemigos.",
  rules: {
    equipGate: {
      lineage: "challenger",
    },
  },
  behavior: [
    {
      trigger: "bearer-was-blocked",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
    },
  ],
  source: {
    recordId: 8923,
    torSlug: "lanza_de_fuego",
    catalogueName: "lanza de fuego",
  },
} satisfies IMyloCardEntry;
