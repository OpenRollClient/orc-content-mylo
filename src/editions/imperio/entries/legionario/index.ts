import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "020",
  name: {
    en: "Legionario",
    es: "Legionario",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: ["Mercenary"],
  abilityFamilies: ["choose-mode-or-name", "draw", "search"],
  abilityNotes: [
    "Hellenic anniversary #313. Unlimited within the deck size. On entry search a namesake, draw one or pass.",
  ],
  abilityTextEs:
    "Puedes tener más de 3 Legionario en tu Mazo Castillo. Cuando Legionario entra en juego, puedes buscar Legionario en tu Mazo Castillo y ponerlo en tu mano.",
  flavorText: "Hasta los confines del mundo llegarán los hombres de Roma.",
  rules: { protectionFlags: ["Mercenary"] },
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
              label: "own-castle",
              operations: [
                {
                  kind: "search-zone",
                  amount: 1,
                  target: {
                    side: "own",
                    area: "single",
                    flags: ["MatchSelfName"],
                    lineage: "none",
                    kindFlags: ["Ally"],
                  },
                  fromZones: ["Castle"],
                  toZone: "hand",
                },
              ],
            },
            { label: "draw-1", operations: [{ kind: "draw", amount: 1, fromZones: ["Castle"] }] },
            { label: "skip", operations: [] },
          ],
        },
      ],
    },
  ],
  source: {
    recordId: 8813,
    torSlug: "legionario",
    catalogueName: "legionario",
  },
} satisfies IMyloCardEntry;
