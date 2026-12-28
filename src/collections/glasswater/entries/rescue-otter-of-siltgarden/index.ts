import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "150",
  name: {
    en: "Rescue Otter of Siltgarden",
    es: "Nutria de rescate de Jardín del Limo",
    de: "Rettungsotter von Schlickgarten",
    fr: "Loutre de sauvetage de Jardin de Vase",
    zh: "淤泥园的救援水獭",
    jp: "泥の庭の救助カワウソ",
  },
  flavor: {
    en: "White lilies mark the buried streets. Small teeth hold the lifeline fast.",
    es: "Los lirios blancos señalan las calles sepultadas. Dientes pequeños sujetan la cuerda de rescate.",
    de: "Weiße Lilien säumen die verschütteten Straßen. Kleine Zähne halten die Rettungsleine fest.",
    fr: "Des lys blancs dessinent les rues ensevelies. De petites dents agrippent la corde de secours.",
    zh: "白百合勾出深埋的街巷。小小的牙齿紧咬救生绳。",
    jp: "白百合が埋もれた道を縁取る。小さな歯が命綱を離さない。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["damage-or-reflection", "attack-or-block"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockMultiple"],
  },
} satisfies IMythosOriginalEntry;
