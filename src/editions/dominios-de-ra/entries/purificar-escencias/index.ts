import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "057",
  name: {
    en: "Purificar Escencias",
    es: "Purificar Escencias",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["protection", "banish"],
  abilityNotes: [],
  abilityTextEs:
    "En la Fase de Asignación de Daño, juega Purificar Escencias para reducir todo el daño a 0.",
  flavorText:
    "Espíritus malignos infestan la noche, mi poder los transforma en ka puro. El mundo debe mantener libre de la maligna polución de Apophis.",
  rules: {
    flags: ["BattleOnly"],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      responseTriggers: ["damage-assignment"],
      triggerFilter: { side: "any" },
      operations: [
        { kind: "prevent-effect", amount: 0, duration: "turn", preventKind: "combat-damage" },
        {
          kind: "banish",
          amount: 1,
          select: 1,
          optional: 1,
          minCount: 0,
          perDeclaredAttacker: 1,
          fromZones: ["Graveyard"],
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            kindFlags: ["Any"],
            zones: ["Graveyard"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1805,
    torSlug: "purificar-escencias",
    catalogueName: "purificar escencias",
  },
} satisfies IMyloCardEntry;
