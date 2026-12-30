import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "172",
  name: {
    en: "Gusano de Limerick",
    es: "Gusano de Limerick",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Si Gusano de Limerick no es bloqueado duplica su fuerza.",
  flavorText:
    "Un titán custodia los tesoros que Balor dejó atrás, ¿quién retará su inmenso poder?.",
  rules: {
    auras: [
      {
        side: "own",
        selfOnly: 1,
        cardFlags: ["AttackOnEntry"],
        condition: {
          kind: "controls-named-card",
          nameWord: "crom",
          kindFlags: ["Ally"],
          side: "own",
          count: 1,
        },
      },
    ],
  },
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          duration: "permanent",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
            unblockedAttacker: 1,
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9029,
    torSlug: "gusano_de_limerick",
    catalogueName: "gusano de limerick",
  },
} satisfies IMyloCardEntry;
