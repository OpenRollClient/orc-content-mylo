import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "031",
  name: {
    en: "Atlas",
    es: "Atlas",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "royal",
  cost: 3,
  force: 6,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block", "modify-force", "destroy"],
  abilityNotes: [
    "Hellenic anniversary #075. Can intercept an unblockable Ally. Attacking costs two Force and destroys Atlas at turn end.",
  ],
  abilityTextEs:
    "Atlas puede bloquear a más de un Aliado hasta agotar su fuerza. Atlas no puede ser declarado atacante y no puede portar armas.",
  flavorText:
    "El peso del mundo sobre sus hombros, el perfecto castigo para el Titán más poderoso.",
  rules: { combatFlags: ["CanBlockUnblockable"] },
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: -2,
          duration: "turn",
          target: { side: "own", area: "single", lineage: "none", flags: ["SelfOnly"] },
        },
        { kind: "schedule-self-destruction", amount: 0 },
      ],
    },
  ],
  source: {
    recordId: 1543,
    torSlug: "atlas",
    catalogueName: "atlas",
  },
} satisfies IMyloCardEntry;
