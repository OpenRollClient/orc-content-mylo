import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "278",
  name: {
    en: "Ojo Udyat",
    es: "Ojo Udyat",
  },
  kind: "gold",
  lineage: "none",
  rarity: "royal",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["banish", "search", "resource-cost"],
  abilityNotes: [
    "When the rival plays a card, exile this reserved Gold to find a Totem and pay its cost.",
  ],
  abilityTextEs:
    "En respuesta a que tu oponente juegue una carta, si Ojo Udyat está en tu Reserva de Oro, puedes desterrarlo para buscar una carta de Tótem o de Orbe en tu Mazo Castillo y ponerlo en juego sin pagar su coste.",
  flavorText:
    "El ojo que lo ve todo, atribuido a Ra y a Horus. Es el poder que brilla en todas las cosas y controla la vida, tanto su comienzo como su fin, nada escapa a su mirar.",
  goldValue: 1,
  rules: {
    flags: ["ActiveGold"],
  },
  behavior: [
    {
      trigger: "response-play",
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
            zones: ["Castle"],
            kindFlags: ["Totem"],
          },
          fromZones: ["Castle"],
          toZone: "support",
          placement: "paid-play",
          minCount: 1,
          maxCount: 1,
        },
      ],
      activationCosts: [
        {
          kind: "banish-self",
          amount: 1,
          zones: ["Reserve"],
        },
      ],
      triggerFilter: { side: "opposing" },
      responseTriggers: ["card-play"],
    },
  ],
  source: {
    recordId: 9265,
    torSlug: "ojo_udyat",
    catalogueName: "ojo udyat",
  },
} satisfies IMyloCardEntry;
