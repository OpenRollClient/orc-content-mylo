import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "107",
  name: {
    en: "Cristasiros",
    es: "Cristasiros",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a un ataque oponente, puedes pagar 3 de Oro para agrupar un Aliado.",
  flavorText:
    "Un rey agrupará a los galos, pero la guerra corrompe el alma y la transforma en una simple sombra.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 3,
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
      usesPerTurn: 50,
      responseTriggers: ["attack-declaration"],
    },
  ],
  source: {
    recordId: 8964,
    torSlug: "cristasiros",
    catalogueName: "cristasiros",
  },
} satisfies IMyloCardEntry;
