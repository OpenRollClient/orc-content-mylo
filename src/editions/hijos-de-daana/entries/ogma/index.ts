import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "004",
  name: {
    en: "Ogma",
    es: "Ogma",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "royal",
  cost: 3,
  force: 3,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block", "look-or-reveal"],
  abilityNotes: [
    "Daana Anniversary. Force three. Immediate attack, uncounterable and optional hand inspection after damage.",
  ],
  abilityTextEs:
    "Ogma no puede ser anulado, puede atacar el turno que entra en juego, si hace daño al Mazo Castillo de tu oponente, puedes ver su Mano.",
  flavorText: "El esplendor del sol, campeón de la virtud, de la sabiduría; nadie negará su poder.",
  rules: {
    protectionFlags: ["CannotBeCountered"],
    flags: ["AttackOnEntry"],
  },
  behavior: [
    {
      trigger: "self-deals-castle-damage",
      goldCost: 0,
      operations: [
        {
          kind: "look-and-reorder",
          inspectOnly: 1,
          amount: 50,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Hand"],
          },
          fromZones: ["Hand"],
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 8861,
    torSlug: "ogma",
    catalogueName: "ogma",
  },
} satisfies IMyloCardEntry;
