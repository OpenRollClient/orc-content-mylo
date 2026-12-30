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
  abilityFamilies: ["choose-mode-or-name", "cancel-or-suppress", "resource-cost"],
  abilityNotes: [
    "Suppress a named card while in play. Pay two Gold to prevent this Ally being destroyed or banished by an opposing ability.",
  ],
  abilityTextEs:
    "Cuando Takelot entra en juego, nombra una carta para que ésta y todas sus copias pierdan su Habilidad mientras Takelot esté en juego. En respuesta a que Takelot sea destruido o desterrado por una Habilidad oponente, puedes pagar 2 Oros para prevenirlo.",
  flavorText:
    "El Ka lo es todo, el espíritu le da forma al mundo. Si entiendes esto nada será un misterio, ni la vida, ni la muerte. El flujo del tiempo se detiene y los dioses simplemente son un reflejo de nuestra alma.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        { kind: "choose-mode", amount: 1, chooseKind: "choose-card-name", publicNamePool: [] },
        {
          kind: "apply-aura",
          amount: 1,
          useName: 1,
          aura: { side: "any", suppress: 1 },
          duration: "while-source-in-play",
        },
      ],
    },
    {
      trigger: "response-play",
      goldCost: 2,
      unlimitedUses: 1,
      responseSelfOnly: 1,
      responseByOpponent: 1,
      responseAbilityOnly: 1,
      responseTriggers: ["destruction", "banish"],
      operations: [
        { kind: "prevent-effect", amount: 1, preventKind: "departure", duration: "immediate" },
      ],
    },
  ],
  source: {
    recordId: 1782,
    torSlug: "takelot",
    catalogueName: "takelot",
  },
} satisfies IMyloCardEntry;
