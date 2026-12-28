import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "154",
  name: {
    en: "Bridge Mender of Siltgarden",
    es: "Reparador de puentes de Jardín del Limo",
    de: "Brückenbauer von Schlickgarten",
    fr: "Raccommodeur de ponts de Jardin de Vase",
    zh: "淤泥园的修桥匠",
    jp: "泥の庭の橋直し",
  },
  flavor: {
    en: "White lilies mark the buried streets. Even a single plank can reunite families.",
    es: "Los lirios blancos señalan las calles sepultadas. Basta un tablón para reunir a una familia.",
    de: "Weiße Lilien säumen die verschütteten Straßen. Ein Brett kann Familien wieder vereinen.",
    fr: "Des lys blancs dessinent les rues ensevelies. Une planche suffit parfois à réunir une famille.",
    zh: "白百合勾出深埋的街巷。一块木板也能让家人团聚。",
    jp: "白百合が埋もれた道を縁取る。板一枚で家族が再会することもある。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: [],
  force: 4,
  rarity: "royal",
  kind: "ally",
  cost: 5,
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
  ],
  abilityFamilies: ["generate-resource", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "other-own-lineage",
        lineage: "faerie",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;
