import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "115",
  name: {
    en: "Rooftop Ferrywoman of Twin Quays",
    es: "Barquera de los tejados de Muelles Gemelos",
    de: "Dachfährfrau von Zwillingskai",
    fr: "Passeuse des toits de Quai-Jumeau",
    zh: "双栈埠的屋脊渡娘",
    jp: "双子波止場の屋根伝いの渡し守",
  },
  flavor: {
    en: "Only one quay casts a shadow. Chimneys serve as mooring posts.",
    es: "Solo un muelle proyecta sombra. Las chimeneas sirven de amarras.",
    de: "Nur ein Kai wirft einen Schatten. Schornsteine dienen als Poller.",
    fr: "Un seul quai projette une ombre. Les cheminées servent de bornes d’amarrage.",
    zh: "只有一座码头投下影子。烟囱成了系船桩。",
    jp: "影があるのは片方の岸壁だけだ。煙突に舟をつなぐ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
          duration: "turn",
        },
      ],
    },
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "attack-or-block", "draw"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockUnblockable"],
  },
} satisfies IMythosOriginalEntry;
