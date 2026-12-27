import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "049",
  name: {
    en: "Mordred's Gaze",
    es: "La Mirada de Mordred",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder", "attack-or-block"],
  abilityNotes: [
    "Respond when declaring your block by returning your attack-line Allies to defense and making them eligible to block.",
  ],
  abilityTextEs:
    "En respuesta a declarar tu bloqueo, tus Aliados en línea de ataque vuelven a la línea de defensa y pueden ser declarados bloqueadores.",
  flavorText:
    "Nunca mires sus ojos, ellos son el patíbulo, el fin de todo caballero.",
  rules: {
    flags: ["BattleOnly", "Flash"],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "regroup-card",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["RequiresAttacking"],
            zones: ["Attack"],
          },
        },
      ],
      responseTriggers: ["attack-declaration"],
    },
  ],
  source: {
    recordId: 1325,
    torSlug: "la-mirada-de-mordred",
    catalogueName: "la mirada de mordred",
    unityArtworkId: 449,
  },
} satisfies IMyloCardEntry;
