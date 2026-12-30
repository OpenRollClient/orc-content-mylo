import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "206",
  name: {
    en: "Satiros Libres",
    es: "Satiros Libres",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["cancel-or-suppress", "draw"],
  abilityNotes: [
    "Hellenic anniversary #297. Cancel an activated Weapon ability and draw one card.",
  ],
  abilityTextEs:
    "Juega Sátiros Libres para cancelar la habilidad de un arma en juego, hasta el final del turno.",
  flavorText: "Locos señores de las festividades. Desinhibidos, desordenados, libres.",
  rules: { flags: ["Flash"] },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        { kind: "cancel-ability-or-attack", amount: 1 },
        { kind: "draw", amount: 1, fromZones: ["Castle"] },
      ],
      triggerFilter: { kindFlags: ["Weapon"] },
      responseTriggers: ["ability-activation"],
    },
  ],
  source: {
    recordId: 1718,
    torSlug: "satiros-libres",
    catalogueName: "satiros libres",
  },
} satisfies IMyloCardEntry;
