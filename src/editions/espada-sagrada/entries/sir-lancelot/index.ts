import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "003",
  name: {
    en: "Sir Lancelot",
    es: "Sir Lancelot",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "royal",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["protection", "weapon-attachment", "modify-force"],
  abilityNotes: [
    "Talismans cannot affect Lancelot.",
    "He has no Weapon limit.",
    "He gains 2 Force per Weapon attached to him.",
  ],
  abilityTextEs:
    "Sir Lancelot no puede ser afectado por Talismanes. No tiene límite de armas. Por cada arma que porte, gana + 2 a la fuerza.",
  flavorText:
    "El Caballero más noble no necesita títulos ni medallas, tan sólo un caballo, una espada y una causa justa para combatir a los enemigos de su rey.",
  rules: {
    protectionFlags: ["ImmuneTalismans"],
    flags: ["UnlimitedWeapons"],
    forceModifiers: [
      {
        condition: "self-per-attached-weapon",
        amount: 2,
        lineage: "none",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1279,
    torSlug: "sir-lancelot",
    catalogueName: "sir lancelot",
    unityArtworkId: 403,
  },
} satisfies IMyloCardEntry;
