import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "148",
  name: {
    en: "Deep Diver of Siltgarden",
    es: "Buzo del abismo de Jardín del Limo",
    de: "Tiefentaucher von Schlickgarten",
    fr: "Plongeur des abysses de Jardin de Vase",
    zh: "淤泥园的深潜者",
    jp: "泥の庭の深淵の潜り手",
  },
  flavor: {
    en: "White lilies mark the buried streets. A single tug means home.",
    es: "Los lirios blancos señalan las calles sepultadas. Un tirón significa volver a casa.",
    de: "Weiße Lilien säumen die verschütteten Straßen. Ein Ruck heißt Heimkehr.",
    fr: "Des lys blancs dessinent les rues ensevelies. Une secousse signifie le retour.",
    zh: "白百合勾出深埋的街巷。拉一下绳子，就是回家。",
    jp: "白百合が埋もれた道を縁取る。綱を一度引けば帰還の合図だ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: ["Fury"],
  force: 1,
  rarity: "courtier",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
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
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
