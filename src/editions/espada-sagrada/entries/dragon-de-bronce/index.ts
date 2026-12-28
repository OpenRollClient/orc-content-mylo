import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "024",
  name: {
    en: "Bronze Dragon",
    es: "Dragón de Bronce",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "royal",
  cost: 4,
  force: 3,
  printedKeywords: ["Challenger"],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: [
    "When declared as attacker, require a block from an opposing Ally of your choice.",
  ],
  abilityTextEs:
    "Cuando Dragón de Bronce sea declarado atacante, debe ser bloqueado por un Aliado oponente a tu elección.",
  flavorText:
    "Él conoce cada hechizo, cada rincón del mundo y cada silencio. En su biblioteca, hasta el mago más poderoso se pondría a llorar.",
  rules: {
    flags: ["Challenger"],
    combat: { attackerChoosesBlocker: 1 },
  },
  original: {
    kind: "ally",
    printedKeywords: [],
  },
  source: {
    recordId: 1300,
    torSlug: "dragon-de-bronce",
    catalogueName: "dragon de bronce",
    unityArtworkId: 424,
  },
} satisfies IMyloCardEntry;
