import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "190",
  name: {
    en: "Named Squire",
    es: "Nombrado Escudero",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: [
    "During your vigil, choose an opposing Ally.",
    "It cannot block Knights through turn end.",
  ],
  abilityTextEs:
    "En tu fase de vigilia, elige un Aliado oponente y éste no podrá bloquear Caballeros hasta el final del turno.",
  flavorText:
    "Ser un escudero es tarea difícil, pero vale la pena el esfuerzo, un Caballero no se hace de la noche a la mañana.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "restrict-action",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          duration: "turn",
          cannotBlockLineage: "knight",
        },
      ],
    },
  ],
  rules: {
    flags: ["VigilOnly"],
  },
  source: {
    recordId: 1466,
    torSlug: "nombrado-escudero",
    catalogueName: "nombrado escudero",
    unityArtworkId: 590,
  },
} satisfies IMyloCardEntry;
