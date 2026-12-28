import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "157",
  name: {
    en: "Veil of Rain of Siltgarden",
    es: "Velo de lluvia de Jardín del Limo",
    de: "Regenschleier von Schlickgarten",
    fr: "Voile de pluie de Jardin de Vase",
    zh: "淤泥园的雨幕术",
    jp: "泥の庭の雨の帳",
  },
  flavor: {
    en: "White lilies mark the buried streets. Raindrops blur the border between worlds.",
    es: "Los lirios blancos señalan las calles sepultadas. La lluvia desdibuja la frontera entre mundos.",
    de: "Weiße Lilien säumen die verschütteten Straßen. Regen verwischt die Grenze zwischen den Welten.",
    fr: "Des lys blancs dessinent les rues ensevelies. La pluie brouille la frontière entre les mondes.",
    zh: "白百合勾出深埋的街巷。雨滴模糊了两界的边界。",
    jp: "白百合が埋もれた道を縁取る。雨粒が世界の境をぼかす。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Weapon"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
