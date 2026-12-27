import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "353",
  name: {
    en: "Ejercito del Sur",
    es: "Ejercito del Sur",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que 3 copias de tropa esqueleto sean declarados atacantes, juega Ejército del Sur para que ganen 2 a la fuerza hasta la Fase Final.",
  flavorText:
    "Sé que piensas que soy débil, pero no puedo dejar que continúes destruyendo a los inocentes.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
          target: {
            side: "own",
            area: "all",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            zones: ["Attack"],
            cardNameKey: "tropa-esqueleto",
          },
        },
      ],
      responseTriggers: ["attack-declaration"],
      triggerFilter: {
        side: "own",
        cardNameKey: "tropa-esqueleto",
      },
      responseCount: 3,
    },
  ],
  source: {
    recordId: 9210,
    torSlug: "ejercito_del_sur",
    catalogueName: "ejercito del sur",
  },
} satisfies IMyloCardEntry;
