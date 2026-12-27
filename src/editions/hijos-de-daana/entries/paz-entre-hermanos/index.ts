import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "128",
  name: {
    en: "Paz Entre Hermanos",
    es: "Paz Entre Hermanos",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a un ataque oponente, juega Paz Entre Hermanos para cancelarlo.",
  flavorText:
    "Ty y yo tenenos las mismas manos, bebemos de las mismas aguas y soñamos con los mismos dioses, no volveremos a cruzar espadas.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "cancel-ability-or-attack",
          amount: 0,
        },
      ],
      responseTriggers: ["attack-declaration"],
    },
  ],
  source: {
    recordId: 8985,
    torSlug: "paz_entre_hermanos",
    catalogueName: "paz entre hermanos",
  },
} satisfies IMyloCardEntry;
