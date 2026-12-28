import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "031",
  name: {
    en: "Maquinaria de Guerra",
    es: "Maquinaria de Guerra",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: ["Machinery"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Juega Maquinaria de Guerra en tu Línea de Apoyo. En tu Fase de Vigilia, sólo una vez por turno puedes pagar 2 Oros para que tu oponente bote 3 cartas de su Mazo Castillo.",
  flavorText:
    "Ningún ejército podrá dominar las máquinas de guerra como lo hacían los romanos.",
  rules: {
    machineryAllyMinimum: 0,
    flags: ["SupportLineWeapon"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "mill-opponent",
          amount: 3,
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 8824,
    torSlug: "maquinaria_de_guerra",
    catalogueName: "maquinaria de guerra",
  },
} satisfies IMyloCardEntry;
