import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "050",
  name: {
    en: "Holy Grail",
    es: "Santo Grial",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["protection", "move-or-reorder"],
  abilityNotes: [
    "Respond to destruction of one of your cards in play by returning that card to hand.",
  ],
  abilityTextEs:
    "En respuesta a que una de tus cartas en juego sea destruida, juega a Santo Grial para subirla a la mano.",
  flavorText:
    "La copa de un carpintero encierra el secreto de todo aquello que hemos perdido.",
  rules: {
    flags: ["Flash"],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 1,
          duration: "immediate",
          preventKind: "destruction",
        },
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["AllPlay"],
            kindFlags: ["Any"],
          },
          fromZones: ["AllPlay"],
          toZone: "hand",
        },
      ],
      responseTriggers: ["destruction"],
    },
  ],
  source: {
    recordId: 1326,
    torSlug: "santo-grial",
    catalogueName: "santo grial",
    unityArtworkId: 450,
  },
} satisfies IMyloCardEntry;
