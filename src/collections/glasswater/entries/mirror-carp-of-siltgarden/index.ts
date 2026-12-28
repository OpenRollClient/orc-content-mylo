import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "153",
  name: {
    en: "Mirror Carp of Siltgarden",
    es: "Carpa de espejo de Jardín del Limo",
    de: "Spiegelkarpfen von Schlickgarten",
    fr: "Carpe miroir de Jardin de Vase",
    zh: "淤泥园的镜鲤",
    jp: "泥の庭の鏡鯉",
  },
  flavor: {
    en: "White lilies mark the buried streets. Each scale holds a different face.",
    es: "Los lirios blancos señalan las calles sepultadas. Cada escama guarda un rostro distinto.",
    de: "Weiße Lilien säumen die verschütteten Straßen. Jede Schuppe birgt ein anderes Gesicht.",
    fr: "Des lys blancs dessinent les rues ensevelies. Chaque écaille abrite un visage différent.",
    zh: "白百合勾出深埋的街巷。每片鳞都藏着不同的面孔。",
    jp: "白百合が埋もれた道を縁取る。鱗ごとに違う顔が映る。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: ["Unblockable"],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 5,
  behavior: [
    {
      trigger: "damage-to-castle",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
