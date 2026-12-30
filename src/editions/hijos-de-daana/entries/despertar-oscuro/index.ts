import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "047",
  name: {
    en: "Despertar Oscuro",
    es: "Despertar Oscuro",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["draw", "discard"],
  abilityNotes: ["Daana Anniversary. Own regroup or Vigil. Draw three then discard one."],
  abilityTextEs:
    "En respuesta a tu Fase de Agrupación, puedes jugar Despertar Oscuro para robar 3 cartas y luego descartar 1 carta.",
  flavorText: "Los seres del inframundo se levantan para robar los poderes de la luz.",
  rules: { flags: ["VigilOnly"] },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        { kind: "draw", amount: 3, fromZones: "castle" },
        { kind: "discard-cards", amount: 1 },
      ],
    },
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 3,
          fromZones: "castle",
        },
        {
          kind: "discard-cards",
          amount: 1,
        },
      ],
      responseTriggers: ["regroup-phase"],
      triggerFilter: {
        side: "own",
      },
    },
  ],
  source: {
    recordId: 8904,
    torSlug: "despertar_oscuro",
    catalogueName: "despertar oscuro",
  },
} satisfies IMyloCardEntry;
