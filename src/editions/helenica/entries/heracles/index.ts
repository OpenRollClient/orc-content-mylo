import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "014",
  name: {
    en: "Heracles",
    es: "Heracles",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "royal",
  cost: 4,
  force: 4,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block", "look-or-reveal"],
  abilityNotes: [
    "Helénica Aniversario #103. Attack on entry. After dealing Castle damage you may inspect the opposing hand.",
  ],
  abilityTextEs:
    "Cuando Heracles entra en juego, si tienes El Gran Zeus en juego, tu oponente debe jugar con su mano descubierta mientras tengas ambos Aliados en juego.",
  flavorText:
    "El poderoso hijo de Zeus se levantó con la esperanza de encontrar libertad para el hombre.",
  rules: { flags: ["AttackOnEntry"] },
  behavior: [
    {
      trigger: "self-deals-castle-damage",
      optional: 1,
      goldCost: 0,
      operations: [
        {
          kind: "look-and-reorder",
          inspectOnly: 1,
          amount: 1,
          dynamicAmount: "opposing-hand-count",
          fromZones: ["Hand"],
          target: { side: "opposing", area: "all", lineage: "none", flags: [] },
        },
      ],
    },
  ],
  source: {
    recordId: 1526,
    torSlug: "heracles",
    catalogueName: "heracles",
  },
} satisfies IMyloCardEntry;
