import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "240",
  name: {
    en: "Mogons",
    es: "Mogons",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "royal",
  cost: 5,
  force: 4,
  printedKeywords: ["Fury"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mogons puede atacar en el turno que entra en juego. En respuesta a finalizar el turno, puedes buscar un Arma en tu Mazo Castillo y ponerla en juego sin pagar su coste.",
  flavorText:
    "Un poderoso señor adoran las personas del norte de Inglaterra, lo único que pide a cambio es que sus súbditos sean valientes y leales a su causa,",
  rules: {
    flags: ["AttackOnEntry"],
  },
  behavior: [
    {
      trigger: "end-turn",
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
            kindFlags: ["Weapon"],
          },
          fromZones: ["Castle"],
          toZone: "support",
          placement: "free-play",
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9097,
    torSlug: "mogons",
    catalogueName: "mogons",
  },
} satisfies IMyloCardEntry;
