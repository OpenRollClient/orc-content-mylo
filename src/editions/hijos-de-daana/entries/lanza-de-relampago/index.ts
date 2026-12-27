import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "200",
  name: {
    en: "Lanza de Relampago",
    es: "Lanza de Relampago",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a un ataque oponente, juega Lanza de Relámpago para que un Aliado oponente vuelve a la Línea de Defensa.",
  flavorText:
    'El poder del rayo concentrado en un conjuro, especial para derrotar enemigos demasiado "inquietos".',
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "regroup-card",
          amount: 0,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["RequiresAttacking"],
            zones: ["Attack"],
          },
        },
      ],
      responseTriggers: ["attack-declaration"],
    },
  ],
  source: {
    recordId: 9057,
    torSlug: "lanza_de_relampago",
    catalogueName: "lanza de relampago",
  },
} satisfies IMyloCardEntry;
