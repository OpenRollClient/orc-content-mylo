import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "084",
  name: {
    en: "Sir Lionel",
    es: "Sir Lionel",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: [
    "At your turn end, optionally regroup Lionel if he is on the attack line.",
  ],
  abilityTextEs:
    "En respuesta a finalizar tu turno, si Sir Lionel está en línea de ataque puedes agruparlo.",
  flavorText:
    "El joven caballero mira su camino, atrás a quedado la seguridad del hogar, así debe vivirse la vida.",
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "regroup-card",
          amount: 1,
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1360,
    torSlug: "sir-lionel",
    catalogueName: "sir lionel",
    unityArtworkId: 484,
  },
} satisfies IMyloCardEntry;
