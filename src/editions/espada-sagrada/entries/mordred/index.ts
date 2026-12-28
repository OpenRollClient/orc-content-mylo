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
  force: 2,
  printedKeywords: ["Challenger"],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: [
    "When declared as attacker, require a block from an opposing Ally of your choice.",
  ],
  abilityTextEs:
    "Si Mordred es declarado atacante, debe ser bloqueado por un Aliado oponente a tu elección.",
  flavorText:
    "Una luz siniestra brilla en sus ojos, aunque vista como caballero, no es humano, es la semilla del mal más puro.",
  rules: {
    flags: ["Challenger"],
    combat: { attackerChoosesBlocker: 1 },
  },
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
