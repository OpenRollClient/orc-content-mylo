import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "209",
  name: {
    en: "Daga Griega",
    es: "Daga Griega",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, el portador de Daga Griega pierde 1 a la fuerza.",
  flavorText: "¿Asesinato? Yo lo llamo un ligero cambio en el poder.",
  rules: {
    combatFlags: ["AllowOpposingEquip"],
    forceModifiers: [
      {
        condition: "bearer",
        amount: -1,
        lineage: "none",
        conditionGate: {
          kind: "during-vigil",
        },
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1721,
    torSlug: "daga-griega",
    catalogueName: "daga griega",
  },
} satisfies IMyloCardEntry;
