import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "020",
  name: {
    en: "Air Dragon",
    es: "Dragón de Aire",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "royal",
  cost: 4,
  force: 4,
  printedKeywords: ["Fury", "Unblockable"],
  abilityFamilies: ["attack-or-block", "draw"],
  abilityNotes: ["Leyendas PB 4.0 p. 11. Unblockable and ready on entry. On attack with two or more Dragons you may draw a card."],
  abilityTextEs: "Dragón del Aire puede atacar cuando entra en juego.",
  flavorText:
    "El firmamento se abre en dos, entonces escuchas la canción de un ser antiguo, arcano. Un ser que con su sabiduría podría iluminar al mundo, pero que ha decidido alejarse…quizás para siempre.",
  rules: {
    flags: ["AttackOnEntry", "Unblockable"],
  },
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      condition: { kind: "has-own-lineage-count", lineage: "dragon", count: 2 },
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            { label: "skip", operations: [{ kind: "draw", amount: 0, fromZones: "castle" }] },
            { label: "draw-1", operations: [{ kind: "draw", amount: 1, fromZones: "castle" }] },
          ],
        },
      ],
    },
  ],
  original: {
    kind: "ally",
    printedKeywords: [],
  },
  source: {
    recordId: 1296,
    torSlug: "dragon-de-aire",
    catalogueName: "dragon de aire",
    unityArtworkId: 420,
  },
} satisfies IMyloCardEntry;
