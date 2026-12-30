import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "013",
  name: {
    en: "Shu",
    es: "Shu",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["protection", "resource-cost"],
  abilityNotes: ["Ra Anniversary. Pay one to protect a friendly Talisman in response to play."],
  abilityTextEs:
    "Mientras Shu esté en juego, en respuesta a que juegues un Talismán, puedes pagar 2 Oros para que no pueda ser anulado.",
  flavorText:
    "Soy el viento, tu aliento vital y el padre de la inteligencia. Mi reino está sobre tus pensamientos, flotando en la nube de tus sueños.",
  behavior: [
    {
      trigger: "response-play",
      unlimitedUses: 1,
      goldCost: 1,
      operations: [
        {
          kind: "grant-flags",
          amount: 1,
          binding: "pending-card",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            zones: ["Hand", "Graveyard"],
            kindFlags: ["Talisman"],
          },
          protectionFlags: ["CannotBeCountered"],
          duration: "turn",
        },
      ],
      responseTriggers: ["card-play"],
      triggerFilter: {
        side: "own",
        kindFlags: ["Talisman"],
      },
    },
  ],
  source: {
    recordId: 1761,
    torSlug: "shu",
    catalogueName: "shu",
  },
} satisfies IMyloCardEntry;
