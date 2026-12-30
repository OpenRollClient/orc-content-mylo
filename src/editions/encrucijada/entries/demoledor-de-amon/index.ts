import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "247",
  name: {
    en: "Demoledor de Amon",
    es: "Demoledor de Amon",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "royal",
  cost: 4,
  force: 4,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block", "resource-cost", "cancel-or-suppress", "modify-force"],
  abilityNotes: [
    "Ra #042. Attack immediately. Opposing Talismans affecting this Ally cost two extra Gold. On attack you may force a legal blocker, silence it and lower its Force by one this turn.",
  ],
  abilityTextEs:
    "Talismanes oponentes que afecten a Demoledor de Amon cuestan 2 Oros adicionales. En respuesta a que Demoledor de Amon sea declarado atacante, puedes elegir un Aliado oponente en Línea de Defensa para que bloquee a Demoledor de Amón,hasta la Fase Final ese Aliado pierde su habilidad y pierde 1 a la fuerza.",
  flavorText:
    "¿Qué los Sacerdotes no saben defenderse? Mira lo que las antiguas artes me han entregado, soy el guerrero Amón. Es un placer el conocerte, ahora, prepárate para morir.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "force-block",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            zones: ["Defense"],
          },
          select: 1,
          optional: 1,
        },
        {
          kind: "suppress-abilities",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          binding: "selection",
          duration: "turn",
        },
        {
          kind: "modify-turn-force",
          amount: -1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          binding: "selection",
          duration: "turn",
        },
      ],
    },
  ],
  rules: {
    flags: ["AttackOnEntry"],
    auras: [
      {
        side: "own",
        kindFlags: ["Ally"],
        selfOnly: 1,
        targetGoldTax: 2,
        taxKindFlags: ["Talisman"],
      },
    ],
  },
  source: {
    recordId: 9234,
    torSlug: "demoledor_de_amon",
    catalogueName: "demoledor de amon",
  },
} satisfies IMyloCardEntry;
