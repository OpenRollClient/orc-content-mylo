import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "205",
  name: {
    en: "Animated Vegetation",
    es: "Vegetación Animada",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["destroy", "modify-force"],
  abilityNotes: [
    "In your vigil, destroy one Gold you control to set an opposing Ally's Force to 0 through turn end.",
  ],
  abilityTextEs:
    "En tu fase de vigilia, destruye uno de tus oros para que un Aliado oponente tenga fuerza cero hasta el final del turno.",
  flavorText:
    "Hongos animados, plantas carnívoras y enredaderas asesinas devoran a quienes osan invadir los dominios de los grandes magos.",
  rules: {
    flags: ["VigilOnly"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "set-force",
          amount: 0,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
      ],
      activationCosts: [
        {
          kind: "destroy-own-gold",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1481,
    torSlug: "vegetacion-animada",
    catalogueName: "vegetacion animada",
    unityArtworkId: 605,
  },
} satisfies IMyloCardEntry;
