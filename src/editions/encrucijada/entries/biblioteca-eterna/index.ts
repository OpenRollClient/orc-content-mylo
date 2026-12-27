import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "279",
  name: {
    en: "Biblioteca Eterna",
    es: "Biblioteca Eterna",
  },
  kind: "gold",
  lineage: "none",
  rarity: "royal",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, si Biblioteca Eterna está en tu Reserva de Oro, puedes desterrarla para robar 2 cartas.",
  flavorText:
    "El conocimiento del mundo en un solo lugar, los sabios vienen de todas partes a aprender. La enseñanza es dejada a los dioses que gobiernan a las letras.",
  goldValue: 1,
  rules: {
    flags: ["ActiveGold"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
      activationCosts: [
        {
          kind: "banish-from-zone",
          amount: 1,
          zones: ["Reserve"],
          kindFlags: ["Gold"],
        },
      ],
      optional: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 9266,
    torSlug: "biblioteca_eterna",
    catalogueName: "biblioteca eterna",
  },
} satisfies IMyloCardEntry;
