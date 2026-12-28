import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "018",
  name: {
    en: "Jaques de Molay",
    es: "Jaques de Molay",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "royal",
  cost: 4,
  force: 4,
  printedKeywords: ["Fury"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Jaques de Molay puede atacar cuando entra en juego. Si lo hace, busca en el Mazo Castillo de tu oponente 2 Talismanes y envíalos al Cementerio.",
  flavorText:
    "El último templario morirá con honor, contemplando los ojos de sus enemigos.",
  rules: {
    flags: ["AttackOnEntry"],
  },
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 2,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Castle"],
            kindFlags: ["Talisman"],
          },
          fromZones: ["Castle"],
          toZone: "graveyard",
          minCount: 2,
          maxCount: 2,
        },
      ],
      condition: {
        kind: "self-entered-this-turn",
      },
    },
  ],
  source: {
    recordId: 8747,
    torSlug: "jaques_de_molay",
    catalogueName: "jaques de molay",
  },
} satisfies IMyloCardEntry;
