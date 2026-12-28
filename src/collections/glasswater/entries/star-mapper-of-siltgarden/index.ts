import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "152",
  name: {
    en: "Star Mapper of Siltgarden",
    es: "Cartógrafa estelar de Jardín del Limo",
    de: "Sternenkartografin von Schlickgarten",
    fr: "Cartographe céleste de Jardin de Vase",
    zh: "淤泥园的星图师",
    jp: "泥の庭の星図描き",
  },
  flavor: {
    en: "White lilies mark the buried streets. The stars below are older.",
    es: "Los lirios blancos señalan las calles sepultadas. Las estrellas de abajo son más antiguas.",
    de: "Weiße Lilien säumen die verschütteten Straßen. Die Sterne in der Tiefe sind älter.",
    fr: "Des lys blancs dessinent les rues ensevelies. Les étoiles d’en bas sont plus anciennes.",
    zh: "白百合勾出深埋的街巷。水下的星辰更为古老。",
    jp: "白百合が埋もれた道を縁取る。水底の星のほうが古い。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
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
  ],
  abilityFamilies: ["generate-resource", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-if-alone",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
