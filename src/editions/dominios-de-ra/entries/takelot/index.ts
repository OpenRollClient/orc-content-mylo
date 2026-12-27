import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "034",
  name: {
    en: "Takelot",
    es: "Takelot",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Takelot entra en juego, nombra una carta para que ésta y todas sus copias pierdan su Habilidad mientras Takelot esté en juego. En respuesta a que Takelot sea destruido o desterrado por una Habilidad oponente, puedes pagar 2 Oros para prevenirlo.",
  flavorText:
    "El Ka lo es todo, el espíritu le da forma al mundo. Si entiendes esto nada será un misterio, ni la vida, ni la muerte. El flujo del tiempo se detiene y los dioses simplemente son un reflejo de nuestra alma.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 0,
          chooseKind: "choose-card-name",
        },
        {
          kind: "suppress-abilities",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold", "MatchChosenName"],
            zones: ["AllPlay"],
            kindFlags: ["Any"],
          },
          duration: "while-source-in-play",
        },
      ],
    },
    {
      trigger: "response-play",
      goldCost: 2,
      operations: [
        {
          kind: "prevent-effect",
          amount: 1,
          duration: "immediate",
          preventKind: "destruction",
        },
      ],
      responseTriggers: ["destruction"],
    },
    {
      trigger: "response-play",
      goldCost: 2,
      operations: [
        {
          kind: "prevent-effect",
          amount: 1,
          duration: "immediate",
          preventKind: "banish",
        },
      ],
      responseTriggers: ["banish"],
    },
  ],
  source: {
    recordId: 1782,
    torSlug: "takelot",
    catalogueName: "takelot",
  },
} satisfies IMyloCardEntry;
