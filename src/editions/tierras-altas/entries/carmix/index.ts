import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "280",
  name: {
    en: "Carmix",
    es: "Carmix",
  },
  kind: "gold",
  lineage: "none",
  rarity: "royal",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Carmix esté en tu Reserva, los Oros en juego no pueden ser desterrados.",
  flavorText:
    "Su llamado nos invita al combate, seremos uno solo al momento de combatir.",
  goldValue: 1,
  rules: {
    auras: [
      {
        side: "any",
        kindFlags: ["Gold"],
        condition: {
          kind: "min-zone-count",
          count: 1,
          kindFlags: ["Gold"],
          zones: ["Reserve"],
          side: "own",
          cardNameKey: "carmix",
        },
        cardFlags: ["Unbanishable"],
      },
    ],
    flags: ["ActiveGold"],
  },
  behavior: [],
  source: {
    recordId: 9137,
    torSlug: "carmix",
    catalogueName: "carmix",
  },
} satisfies IMyloCardEntry;
