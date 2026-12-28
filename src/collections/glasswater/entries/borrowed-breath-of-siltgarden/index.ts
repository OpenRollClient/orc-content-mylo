import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "155",
  name: {
    en: "Borrowed Breath of Siltgarden",
    es: "Aliento prestado de Jardín del Limo",
    de: "Geborgter Atem von Schlickgarten",
    fr: "Souffle emprunté de Jardin de Vase",
    zh: "淤泥园的借息术",
    jp: "泥の庭の借りた息",
  },
  flavor: {
    en: "White lilies mark the buried streets. Two hearts share one breath.",
    es: "Los lirios blancos señalan las calles sepultadas. Dos corazones comparten un aliento.",
    de: "Weiße Lilien säumen die verschütteten Straßen. Zwei Herzen teilen einen Atemzug.",
    fr: "Des lys blancs dessinent les rues ensevelies. Deux cœurs partagent un souffle.",
    zh: "白百合勾出深埋的街巷。两颗心共用一口气。",
    jp: "白百合が埋もれた道を縁取る。二つの心臓が一息を分け合う。",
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
  cost: 4,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 4,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
