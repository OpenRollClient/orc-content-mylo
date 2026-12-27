import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "052",
  name: {
    en: "Conspiradores",
    es: "Conspiradores",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a un ataque oponente, puedes tomar uno de sus Aliados en Línea de Ataque y ponerlo en tu Línea de Defensa para declararlo bloqueador. Si no es destruido, en la Fase Final vuelve a la Línea de Defensa oponente.",
  flavorText:
    "La traición golpea la espalda del imperio, como un cuchillo ponzoñoso.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "steal-control",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["RequiresAttacking"],
            zones: ["Attack"],
          },
          duration: "turn",
        },
      ],
      responseTriggers: ["attack-declaration"],
    },
  ],
  source: {
    recordId: 8845,
    torSlug: "conspiradores",
    catalogueName: "conspiradores",
  },
} satisfies IMyloCardEntry;
