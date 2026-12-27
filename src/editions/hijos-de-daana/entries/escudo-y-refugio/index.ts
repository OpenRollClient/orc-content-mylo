import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "129",
  name: {
    en: "Escudo y Refugio",
    es: "Escudo y Refugio",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "En respuesta a un ataque oponente, puedes agrupar un Aliado.",
  flavorText:
    "Este hechizo nos cubrirá de la noche y sus demonios, nos dará tiempo para pensar un plan de escape.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "regroup-card",
          amount: 0,
          target: {
            side: "own",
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
    recordId: 8986,
    torSlug: "escudo_y_refugio",
    catalogueName: "escudo y refugio",
  },
} satisfies IMyloCardEntry;
