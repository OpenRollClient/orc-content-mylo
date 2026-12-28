import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "287",
  name: {
    en: "Nemhain",
    es: "Nemhain",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "courtier",
  cost: 3,
  force: 3,
  printedKeywords: ["Fury"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Nemhain puede ser declarado Atacante en el turno en que entra en juego. Al finalizar tu turno, súbelo a tu Mano.",
  flavorText:
    "Mi señora, combatiré junto a tu sagrado brillo, soñaré con un futuro digno de ti.",
  rules: {
    flags: ["AttackOnEntry"],
  },
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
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
          fromZones: ["InPlay"],
          toZone: "hand",
        },
      ],
    },
  ],
  source: {
    recordId: 9144,
    torSlug: "nemhain",
    catalogueName: "nemhain",
  },
} satisfies IMyloCardEntry;
