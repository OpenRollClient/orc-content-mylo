import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "096",
  name: {
    en: "Caballero Blanco",
    es: "Caballero Blanco",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 1,
  force: 1,
  printedKeywords: ["Fury"],
  abilityFamilies: [
    "attack-or-block",
    "choose-mode-or-name",
    "mill",
    "move-or-reorder",
  ],
  abilityNotes: [
    "This Ally may attack on entry. When it enters, shuffle one Graveyard card into your Castle or mill two cards from the opposing Castle.",
  ],
  source: {
    legacyId: "caballero_blanco_el_reto",
    catalogueName: "CABALLERO BLANCO",
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            {
              label: "castle-shuffle",
              operations: [
                {
                  kind: "move-card",
                  amount: 1,
                  select: 1,
                  fromZones: ["Graveyard"],
                  toZone: "castle",
                  placement: "castle-shuffle",
                  minCount: 1,
                  maxCount: 1,
                  target: {
                    side: "own",
                    area: "single",
                    lineage: "none",
                    flags: ["IncludeGold"],
                    kindFlags: ["Any"],
                    zones: ["Graveyard"],
                  },
                  asCost: 1,
                },
              ],
            },
            {
              label: "mill-opponent",
              operations: [
                {
                  kind: "mill-opponent",
                  amount: 2,
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMyloLocalCardEntry;
