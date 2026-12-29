import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "031",
  name: {
    en: "Mordred",
    es: "Mordred",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "royal",
  cost: 3,
  force: 3,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: [
    "LPB4-075/320 R. Mordred can attack on the turn he enters play.",
    "When declared as attacker, require a block from an opposing Ally of your choice.",
  ],
  abilityTextEs:
    "Si Mordred es declarado atacante, debe ser bloqueado por un Aliado oponente a tu elección.",
  flavorText:
    "Una luz siniestra brilla en sus ojos, aunque vista como caballero, no es humano, es la semilla del mal más puro.",
  rules: {
    flags: ["AttackOnEntry"],
  },
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "force-block",
          amount: 1,
          select: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            zones: ["Defense"],
          },
        },
      ],
    },
  ],
  original: {
    kind: "ally",
    printedKeywords: [],
  },
  source: {
    recordId: 1307,
    torSlug: "mordred",
    catalogueName: "mordred",
    unityArtworkId: 431,
  },
} satisfies IMyloCardEntry;
