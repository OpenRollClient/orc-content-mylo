import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "080",
  name: {
    en: "Sidhe Guerrero",
    es: "Sidhe Guerrero",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "courtier",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["draw", "choose-mode-or-name", "resource-cost"],
  abilityNotes: [],
  abilityTextEs: "Sidhe guerrero no puede ser declarado bloqueador.",
  flavorText:
    "Los elfos de la Isla Sagrada son grandes guerreros y están listos para defender su tierra.",
  rules: {
    protectionFlags: ["CannotBlock"],
  },
  behavior: [
    {
      trigger: "discarded-by-effect",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            { label: "draw", operations: [{ kind: "draw", amount: 1 }] },
            {
              label: "gold",
              cost: { kind: "gold", amount: 1 },
              operations: [
                {
                  kind: "move-card",
                  amount: 1,
                  binding: "event-card",
                  fromZones: ["Graveyard"],
                  toZone: "defense",
                  placement: "free-play",
                },
              ],
            },
            { label: "decline", operations: [] },
          ],
        },
      ],
    },
  ],
  source: {
    recordId: 8937,
    torSlug: "sidhe_guerrero",
    catalogueName: "sidhe guerrero",
  },
} satisfies IMyloCardEntry;
