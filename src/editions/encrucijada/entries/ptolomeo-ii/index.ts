import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "238",
  name: {
    en: "Ptolomeo II",
    es: "Ptolomeo II",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["protection", "choose-mode-or-name", "mill"],
  abilityNotes: [],
  abilityTextEs:
    "Paga 4 Oros para prevenir que una de tus cartas en juego sea afectada por una habilidad oponente.",
  flavorText:
    "Yo tomaré la obra de Alejandro y la llevaré hasta las estrellas. Nadie podrá olvidar esta sagrada tierra, Egipto ha de vivir por siempre.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      usesPerTurn: 1,
      triggerFilter: { side: "opposing" },
      responseTriggers: ["card-play", "ability-activation"],
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            { label: "gold", cost: { kind: "gold", amount: 1 }, operations: [] },
            { label: "mill-self", cost: { kind: "mill-self", amount: 3 }, operations: [] },
          ],
        },
        {
          kind: "prevent-effect",
          preventKind: "ability-effect",
          amount: 1,
          select: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            kindFlags: ["Any"],
            zones: ["AllPlay"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9225,
    torSlug: "ptolomeo_ii",
    catalogueName: "ptolomeo ii",
  },
} satisfies IMyloCardEntry;
