import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "038",
  name: {
    en: "Puck",
    es: "Puck",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "royal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["resource-cost", "attack-or-block"],
  abilityNotes: [
    "In the Talisman war, once per turn optionally pay 1 Gold to stop an opposing Ally from blocking or attacking this turn.",
  ],
  abilityTextEs:
    "En guerra de Talismanes y una vez por turno, puedes pagar 1 de oro para que un Aliado oponente no pueda bloquear o atacar durante este turno.",
  flavorText:
    "Suspiro por suspiro, pellizco por pellizco, todo tiene precio…nunca lo olvides.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
          protectionFlags: ["CannotAttack", "CannotBlock"],
        },
      ],
      usesPerTurn: 1,
      optional: 1,
      condition: {
        kind: "during-combat",
      },
    },
  ],
  source: {
    recordId: 1314,
    torSlug: "puck",
    catalogueName: "puck",
    unityArtworkId: 438,
  },
} satisfies IMyloCardEntry;
