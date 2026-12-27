import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "090",
  name: {
    en: "Sesotris Lll",
    es: "Sesotris Lll",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Sesotris lll entra en juego, baraja un Aliado oponente. Tu oponente puede descartar 2 cartas de su Mano o botar 3 cartas de su Mazo Castillo para anular esta carta.",
  flavorText:
    "Mi fortaleza te la doy a ti, tierra del Ken, tierra de mis ancestros. Soy tuyo para siempre, has de mí, lo que quieras.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          opponentChooses: 1,
          counterOffer: 1,
          modes: [
            {
              label: "decline",
              operations: [],
            },
            {
              label: "discard",
              minHandCount: 2,
              operations: [
                {
                  kind: "discard-cards",
                  amount: 2,
                  target: {
                    side: "opposing",
                    area: "all",
                    flags: [],
                    lineage: "none",
                  },
                  voluntary: 1,
                },
              ],
            },
            {
              label: "mill",
              minCastleCount: 3,
              operations: [
                {
                  kind: "mill-opponent",
                  amount: 3,
                },
              ],
            },
          ],
        },
        {
          kind: "move-card",
          amount: 1,
          select: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          toZone: "castle",
          placement: "castle-shuffle",
          fromZones: ["Defense", "Attack"],
        },
      ],
    },
  ],
  source: {
    recordId: 1838,
    torSlug: "sesotris-lll",
    catalogueName: "sesotris lll",
  },
} satisfies IMyloCardEntry;
