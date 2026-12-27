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
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que bajes un Aliado, si Corona Faraónica está en tu Reserva y si tienes uno o más Aliados de raza Faraón en juego, puedes botar la carta superior de tu Mazo Castillo para que ese Aliado pueda ser declarado atacante este turno. Carta Única.",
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
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
          cardFlags: ["AttackOnEntry"],
        },
      ],
      usesPerTurn: 1,
      activationCosts: [
        {
          kind: "mill-self",
          amount: 1,
        },
      ],
      condition: {
        kind: "min-own-lineage-in-play",
        count: 1,
        lineage: "pharaoh",
      },
    },
  ],
  source: {
    recordId: 1971,
    torSlug: "corona_faraonica",
    catalogueName: "corona faraonica",
  },
} satisfies IMyloCardEntry;
