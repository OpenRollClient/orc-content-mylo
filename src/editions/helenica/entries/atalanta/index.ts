import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "157",
  name: {
    en: "Atalanta, the Amazon",
    es: "Atalanta, la Amazona",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "vassal",
  cost: 4,
  force: 4,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block", "protection", "play-permission", "weapon-attachment"],
  abilityNotes: [
    "Attack immediately. While you control a Weapon, this Ally is indestructible. May play a Weapon from hand for free on entry.",
  ],
  abilityTextEs: "Atalanta se considera un Arma.",
  flavorText:
    "La joven Argonauta utiliza su poderoso cuerpo como arma, para ello se ha entrenado toda su vida.",
  rules: {
    cardNameKey: "atalanta-la-amazona",
    flags: ["AttackOnEntry"],
    auras: [
      {
        side: "own",
        selfOnly: 1,
        condition: { kind: "own-has-kind-in-play", kindFlags: ["Weapon"], count: 1 },
        cardFlags: ["Indestructible"],
      },
    ],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          fromZones: ["Hand"],
          toZone: "attached",
          placement: "free-play",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Weapon"],
            zones: ["Hand"],
          },
          minCount: 0,
          maxCount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1669,
    torSlug: "atalanta",
    catalogueName: "atalanta",
  },
} satisfies IMyloCardEntry;
