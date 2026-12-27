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
  abilityFamilies: [],
  abilityNotes: [],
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
          placement: "free-play",
          minCount: 0,
          maxCount: 1,
          optional: 1,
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
      responseTriggers: ["card-play"],
    },
  ],
  source: {
    recordId: 9265,
    torSlug: "ojo_udyat",
    catalogueName: "ojo udyat",
  },
} satisfies IMyloCardEntry;
