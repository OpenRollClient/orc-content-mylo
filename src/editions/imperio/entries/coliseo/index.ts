import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "039",
  name: {
    en: "Coliseo",
    es: "Coliseo",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["draw", "attack-or-block"],
  abilityNotes: ["When attacking, optionally draw one card per friendly attacker."],
  abilityTextEs:
    "Mientras tengas Coliseo en juego, en respuesta a declarar tu ataque, puedes robar una carta por cada Aliado atacante.",
  flavorText: "Al pueblo, pan y circo, ¿entendiste?.",
  behavior: [
    {
      trigger: "start-of-combat",
      goldCost: 0,
      optional: 1,
      condition: { kind: "opponent-turn", negated: 1 },
      operations: [
        { kind: "draw", amount: 0, fromZones: ["Castle"], dynamicAmount: "other-own-attackers" },
      ],
    },
  ],
  source: {
    recordId: 8832,
    torSlug: "coliseo",
    catalogueName: "coliseo",
  },
} satisfies IMyloCardEntry;
