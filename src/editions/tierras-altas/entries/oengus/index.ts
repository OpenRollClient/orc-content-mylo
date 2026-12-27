import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "244",
  name: {
    en: "Oengus",
    es: "Oengus",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "royal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En Guerra de Talismanes, puedes destruir a Oengus para que tu oponente bote 2 cartas de su Mazo Castillo. En tu Fase de Vigilia, si Oengus está en tu Cementerio, puedes pagar 2 Oros para ponerlo en juego sin pagar su coste.",
  flavorText:
    "El único rey picto que llegó a bañarse en sangre Gcot, incluso la isla esmeralda fue víctima.",
  rules: {
    flags: ["Flash"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [],
      condition: {
        kind: "during-vigil",
      },
    },
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
      condition: {
        kind: "during-combat",
      },
    },
    {
      trigger: "while-in-graveyard",
      goldCost: 2,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
          fromZones: ["Graveyard"],
          toZone: "defense",
          placement: "free-play",
        },
      ],
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 9101,
    torSlug: "oengus",
    catalogueName: "oengus",
  },
} satisfies IMyloCardEntry;
