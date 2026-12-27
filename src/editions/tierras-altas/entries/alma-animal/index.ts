import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "303",
  name: {
    en: "Alma Animal",
    es: "Alma Animal",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a un ataque oponente, juega Alma Animal para que uno de tus Aliados tenga fuerza igual a la del Aliado de mayor fuerza en juego, hasta la Fase Final.",
  flavorText:
    "Si crees que hay diferencias entre tú y tu entorno, es que no entiendes nada de magia.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "set-force",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          dynamicAmount: "highest-ally-force",
          duration: "turn",
        },
      ],
      responseTriggers: ["attack-declaration"],
      triggerFilter: {
        side: "opposing",
      },
    },
  ],
  source: {
    recordId: 9160,
    torSlug: "alma_animal",
    catalogueName: "alma animal",
  },
} satisfies IMyloCardEntry;
