import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "057",
  name: {
    en: "Hunos",
    es: "Hunos",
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
    "En respuesta a declarar tu ataque, busca un Aliado en tu Cementerio y ponlo en juego. Debe ser declarado atacante.",
  flavorText:
    "Un enemigo formidable ha llegado desde las estepas, ¿Quién le hará frente?.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          fromZones: "graveyard",
          toZone: "attack",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          placement: "free-play",
          joinsAttack: 1,
        },
      ],
      responseTriggers: ["attack-declaration"],
      triggerFilter: {
        side: "own",
      },
    },
  ],
  source: {
    recordId: 8850,
    torSlug: "hunos",
    catalogueName: "hunos",
  },
} satisfies IMyloCardEntry;
