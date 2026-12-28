import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "149",
  name: {
    en: "Tide Scribe of Siltgarden",
    es: "Escriba de mareas de Jardín del Limo",
    de: "Gezeitenschreiber von Schlickgarten",
    fr: "Scribe des marées de Jardin de Vase",
    zh: "淤泥园的记潮师",
    jp: "泥の庭の潮の書記",
  },
  flavor: {
    en: "White lilies mark the buried streets. The ink dries only at sea.",
    es: "Los lirios blancos señalan las calles sepultadas. La tinta solo se seca en alta mar.",
    de: "Weiße Lilien säumen die verschütteten Straßen. Die Tinte trocknet nur auf See.",
    fr: "Des lys blancs dessinent les rues ensevelies. L’encre ne sèche qu’en mer.",
    zh: "白百合勾出深埋的街巷。墨迹只在海上才会干。",
    jp: "白百合が埋もれた道を縁取る。墨が乾くのは海の上だけだ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 3,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
