import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "221",
  name: {
    en: "Codex Arthuricus",
    es: "Codex Artúricus",
  },
  kind: "gold",
  lineage: "none",
  rarity: "royal",
  cost: 0,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: [
    "banish",
    "damage-or-reflection",
    "protection",
    "play-permission",
    "uniqueness",
  ],
  abilityNotes: [
    "During damage assignment, banish the Codex to reduce all damage to 0.",
    "It cannot be starting Gold.",
    "The printing marks it Unique.",
  ],
  abilityTextEs:
    "En la fase de asignación de daño, destierra Codex Artúricos para reducir todo el daño a 0. No puede ser usado como oro inicial. Carta Única.",
  flavorText:
    "Las reglas para una nueva sociedad, las bases para una nueva nación.",
  goldValue: 1,
  rules: {
    flags: ["Unique", "ActiveGold"],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 0,
          duration: "combat",
          preventKind: "castle-damage",
        },
      ],
      activationCosts: [
        {
          kind: "banish-from-zone",
          amount: 1,
          zones: ["GoldPlay"],
          kindFlags: ["Gold"],
        },
      ],
      optional: 1,
      responseTriggers: ["castle-damage"],
    },
  ],
  source: {
    recordId: 1497,
    torSlug: "codex-arturicus",
    catalogueName: "codex arturicus",
    unityArtworkId: 621,
  },
} satisfies IMyloCardEntry;
