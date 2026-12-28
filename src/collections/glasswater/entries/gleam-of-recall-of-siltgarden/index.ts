import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "156",
  name: {
    en: "Gleam of Recall of Siltgarden",
    es: "Destello del recuerdo de Jardín del Limo",
    de: "Erinnerungsschimmer von Schlickgarten",
    fr: "Lueur du souvenir de Jardin de Vase",
    zh: "淤泥园的忆光术",
    jp: "泥の庭の追憶のきらめき",
  },
  flavor: {
    en: "White lilies mark the buried streets. An old kitchen fills with sunlight.",
    es: "Los lirios blancos señalan las calles sepultadas. Una cocina de antaño se llena de sol.",
    de: "Weiße Lilien säumen die verschütteten Straßen. Sonnenlicht flutet eine Küche aus Kindertagen.",
    fr: "Des lys blancs dessinent les rues ensevelies. Le soleil envahit une cuisine d’autrefois.",
    zh: "白百合勾出深埋的街巷。阳光洒满了记忆里的厨房。",
    jp: "白百合が埋もれた道を縁取る。懐かしい台所に日が差す。",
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
          kind: "mill-opponent",
          amount: 2,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
