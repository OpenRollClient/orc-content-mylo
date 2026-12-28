import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "341",
  name: {
    en: "Guerrero Scot",
    es: "Guerrero Scot",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "vassal",
  cost: 3,
  force: 3,
  printedKeywords: ["Fury"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "GuerreroScot puede atacar el turno que entra en juego. Si lo hace, en la fase final debe ser destruido.",
  flavorText:
    "Dijo, en tu sangre el poder de una raza valiente, debes luchar, aunque ya no quede opcion de triunfar.",
  rules: {
    flags: ["AttackOnEntry"],
  },
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "schedule-self-destruction",
          amount: 0,
        },
      ],
      condition: {
        kind: "self-entered-this-turn",
      },
    },
  ],
  source: {
    recordId: 9198,
    torSlug: "guerrero_scot",
    catalogueName: "guerrero scot",
  },
} satisfies IMyloCardEntry;
