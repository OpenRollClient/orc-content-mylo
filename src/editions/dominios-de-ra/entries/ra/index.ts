import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "007",
  name: {
    en: "Ra",
    es: "Ra",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 5,
  force: 4,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Ra esté en juego, en tu Fase de Vigilia, sólo una vez por turno, puedes pagar 3 Oros para que tu oponente bote 5 cartas de su Mazo Castillo. En respuesta a que Ra sea destruido o desterrado, puedes descartar una carta para prevenirlo. Carta Única.",
  flavorText:
    "Paciente señor del firmamento, escucha las plegarias humanas, lejos de los otros dioses, aún más lejos de los hombres.",
  rules: {
    flags: ["Unique"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 3,
      operations: [
        {
          kind: "mill-opponent",
          amount: 5,
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 1,
          duration: "immediate",
          preventKind: "destruction",
        },
      ],
      activationCosts: [
        {
          kind: "discard-hand",
          amount: 1,
        },
      ],
      responseTriggers: ["destruction"],
    },
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 1,
          duration: "immediate",
          preventKind: "banish",
        },
      ],
      activationCosts: [
        {
          kind: "discard-hand",
          amount: 1,
        },
      ],
      responseTriggers: ["banish"],
    },
  ],
  source: {
    recordId: 1755,
    torSlug: "ra",
    catalogueName: "ra",
  },
} satisfies IMyloCardEntry;
