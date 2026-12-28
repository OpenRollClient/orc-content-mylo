import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "158",
  name: {
    en: "Homeward Call of Siltgarden",
    es: "Llamado del hogar de Jardín del Limo",
    de: "Heimatruf von Schlickgarten",
    fr: "Appel du foyer de Jardin de Vase",
    zh: "淤泥园的归家咒",
    jp: "泥の庭の帰郷の呼び声",
  },
  flavor: {
    en: "White lilies mark the buried streets. A familiar whistle crosses the water.",
    es: "Los lirios blancos señalan las calles sepultadas. Un silbido familiar cruza el agua.",
    de: "Weiße Lilien säumen die verschütteten Straßen. Ein vertrauter Pfiff klingt übers Wasser.",
    fr: "Des lys blancs dessinent les rues ensevelies. Un sifflement familier traverse les eaux.",
    zh: "白百合勾出深埋的街巷。熟悉的口哨声掠过水面。",
    jp: "白百合が埋もれた道を縁取る。懐かしい口笛が水面を渡る。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "royal",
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
          kind: "mill-opponent",
          amount: 1,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
