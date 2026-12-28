import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "020",
  name: {
    en: "Cruz Templaria",
    es: "Cruz Templaria",
  },
  kind: "gold",
  lineage: "none",
  rarity: "royal",
  cost: 0,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: ["search", "resource-cost", "banish", "play-permission"],
  abilityNotes: [
    "Banish Cruz Templaria itself during Vigil. Choose and pay for one eligible Ally from your Castle. Banish that Ally at the end of this turn if it is still in play.",
  ],
  abilityTextEs:
    "En tu fase de vigilia, puedes desterrar a Cruz Templaria, para buscar un Aliado en tu mazo castillo y ponerlo en tu línea de defensa. El Aliado debe ser desterrado al final del turno. Carta única.",
  flavorText:
    "No es lo precioso de las joyas o lo firme del oro, es lo que representa y la fuerza de sus principios lo que le da valor.",
  goldValue: 1,
  rules: {
    flags: ["Unique", "ActiveGold"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
          fromZones: ["Castle"],
          toZone: "defense",
          placement: "paid-play",
        },
        {
          kind: "banish",
          amount: 1,
          timing: "turn-end",
          binding: "selection",
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            kindFlags: ["Ally"],
            flags: [],
          },
        },
      ],
      usesPerTurn: 1,
      activationCosts: [{ kind: "banish-self", amount: 1 }],
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 8749,
    torSlug: "cruz_templaria",
    catalogueName: "cruz templaria",
  },
} satisfies IMyloCardEntry;
