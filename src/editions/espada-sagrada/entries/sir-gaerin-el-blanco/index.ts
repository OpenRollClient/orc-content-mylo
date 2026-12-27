import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "158",
  name: {
    en: "Sir Gaerin the White",
    es: "Sir Gaerin el Blanco",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["destroy", "cancel-or-suppress"],
  abilityNotes: [
    "During your vigil, optionally destroy Gaerin to suppress a Knight's ability through turn end.",
  ],
  abilityTextEs:
    "En tu fase de vigilia puedes destruir a Sir Gaerin, El Blanco, para anular la habilidad de un Caballero hasta el final del turno.",
  flavorText:
    "Quince años a servido a su rey, ¿podrá defenderlo de sus enemigos cuando llegue el momento?.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "knight",
            flags: [],
          },
          duration: "turn",
        },
      ],
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
      optional: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1434,
    torSlug: "sir-gaerin-el-blanco",
    catalogueName: "sir gaerin el blanco",
    unityArtworkId: 558,
  },
} satisfies IMyloCardEntry;
