import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "223",
  name: {
    en: "Corona Faraonica",
    es: "Corona Faraonica",
  },
  kind: "gold",
  lineage: "none",
  rarity: "gold",
  cost: 0,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: ["attack-or-block", "mill"],
  abilityNotes: [
    "From Reserve with a Pharaoh, optionally mill one to let the newly played Ally attack now.",
  ],
  abilityTextEs:
    "En respuesta a que bajes un Aliado, si Corona Faraónica está en tu Reserva y si tienes uno o más Aliados de raza Faraón en juego, puedes botar la carta superior de tu Mazo Castillo para que ese Aliado pueda ser declarado atacante este turno. Carta Única.",
  goldValue: 1,
  rules: { flags: ["Unique", "ActiveGold"] },
  behavior: [
    {
      trigger: "own-play",
      goldCost: 0,
      optional: 1,
      triggerFilter: { kindFlags: ["Ally"] },
      operations: [
        { kind: "mill-self", amount: 1 },
        {
          kind: "grant-flags",
          amount: 1,
          requireMilled: 1,
          cardFlags: ["AttackOnEntry"],
          duration: "turn",
          binding: "event-card",
          target: { side: "own", area: "single", flags: [], lineage: "none", kindFlags: ["Ally"] },
        },
      ],
      responseFrom: "reserve",
      condition: { kind: "min-own-lineage-in-play", count: 1, lineage: "pharaoh" },
    },
  ],
  source: {
    recordId: 1971,
    torSlug: "corona_faraonica",
    catalogueName: "corona faraonica",
  },
} satisfies IMyloCardEntry;
