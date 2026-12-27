import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "266",
  name: {
    en: "Leon Blanco",
    es: "Leon Blanco",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cancela un ataque oponente y baraja tantas cartas de tu Cementerio a tu Mazo Castillo como Aliados te hayan atacado.",
  flavorText:
    "El mensajero de la luz no es un sueño, es un ser capaz de destruir cualquier vestigio del mal.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "cancel-ability-or-attack",
          amount: 0,
        },
        {
          kind: "move-card",
          amount: 0,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Graveyard"],
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          dynamicAmount: "total-attacker-count",
        },
      ],
      responseTriggers: ["attack-declaration"],
    },
  ],
  source: {
    recordId: 9123,
    torSlug: "leon_blanco",
    catalogueName: "leon blanco",
  },
} satisfies IMyloCardEntry;
