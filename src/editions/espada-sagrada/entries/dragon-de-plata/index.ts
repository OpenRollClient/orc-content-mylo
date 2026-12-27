import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "022",
  name: {
    en: "Silver Dragon",
    es: "Dragón de Plata",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "royal",
  cost: 6,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [
    "choose-mode-or-name",
    "resource-cost",
    "draw",
    "discard",
    "mill",
  ],
  abilityNotes: [
    "In your vigil while this Dragon is in play, optionally choose one paid mode.",
    "Pay 1 Gold to draw 1, pay 2 Gold to discard 1 random opposing hand card, or pay 3 Gold to mill 2 from the opposing Castle.",
  ],
  abilityTextEs:
    "Mientras Dragón de Plata esté en juego: en tu fase de vigilia, puedes elegir entre pagar 1 de oro para robar 1 carta; pagar 2 de oro para descartar 1 de tu oponente al azar; o pagar 3 de oro para que tu oponente bote 2 cartas.",
  flavorText:
    "No esta interesada en la guerra con los humanos, es la justicia lo que le importa. Y quizás también un humano, cuyo nombre ni siquiera se atreve a pronunciar.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            {
              label: "draw",
              cost: {
                kind: "gold",
                amount: 1,
              },
              operations: [
                {
                  kind: "draw",
                  amount: 1,
                  fromZones: "castle",
                },
              ],
            },
            {
              label: "discard",
              cost: {
                kind: "gold",
                amount: 2,
              },
              operations: [
                {
                  kind: "discard-cards",
                  amount: 1,
                  random: 1,
                  target: {
                    side: "opposing",
                    area: "all",
                    flags: [],
                    lineage: "none",
                  },
                },
              ],
            },
            {
              label: "mill",
              cost: {
                kind: "gold",
                amount: 3,
              },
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
  source: {
    recordId: 1298,
    torSlug: "dragon-de-plata",
    catalogueName: "dragon de plata",
    unityArtworkId: 422,
  },
} satisfies IMyloCardEntry;
