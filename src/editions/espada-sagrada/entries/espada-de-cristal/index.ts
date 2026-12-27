import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "068",
  name: {
    en: "Crystal Sword",
    es: "Espada de Cristal",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "destroy", "cancel-or-suppress"],
  abilityNotes: [
    "Only a Faerie can carry this Weapon.",
    "In response to the opponent playing a Talisman, optionally destroy the Weapon to cancel that Talisman.",
  ],
  abilityTextEs:
    "Su portador sólo puede ser un Faerie. Si tu oponente juega un Talismán, en respuesta puedes destruir Espada de Cristal para anularlo.",
  flavorText:
    "No faltará un héroe para usarla, no faltará un villano para ambicionarla.",
  rules: {
    equipGate: {
      lineage: "faerie",
    },
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "counter-play",
          amount: 1,
        },
      ],
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
      optional: 1,
      triggerFilter: {
        side: "opposing",
        kindFlags: ["Talisman"],
      },
      responseTriggers: ["card-play"],
    },
  ],
  original: {
    kind: "totem",
    printedKeywords: [],
  },
  source: {
    recordId: 1344,
    torSlug: "espada-de-cristal",
    catalogueName: "espada de cristal",
    unityArtworkId: 468,
  },
} satisfies IMyloCardEntry;
