import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "119",
  name: {
    en: "Hititas",
    es: "Hititas",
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
    "Cancela un ataque oponente. Puedes buscar una carta de Arma en tu Mazo Castillo y ponerla en juego sin pagar su coste.",
  flavorText:
    "Misteriosos hombres máquina, señores de extraño poder. Amos del desierto, separarán las arenas en dos, hasta se detenidos y finalmente caer en la noche del olvido.",
  rules: {
    flags: ["Flash"],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "cancel-ability-or-attack",
          amount: 1,
        },
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Castle"],
            kindFlags: ["Weapon"],
          },
          fromZones: ["Castle"],
          toZone: "attached",
          placement: "free-play",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
      responseTriggers: ["attack-declaration"],
    },
  ],
  source: {
    recordId: 1867,
    torSlug: "hititas",
    catalogueName: "hititas",
  },
} satisfies IMyloCardEntry;
