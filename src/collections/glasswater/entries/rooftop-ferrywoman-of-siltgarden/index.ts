import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "147",
  name: {
    en: "Rooftop Ferrywoman of Siltgarden",
    es: "Barquera de los tejados de Jardín del Limo",
    de: "Dachfährfrau von Schlickgarten",
    fr: "Passeuse des toits de Jardin de Vase",
    zh: "淤泥园的屋脊渡娘",
    jp: "泥の庭の屋根伝いの渡し守",
  },
  flavor: {
    en: "White lilies mark the buried streets. Chimneys serve as mooring posts.",
    es: "Los lirios blancos señalan las calles sepultadas. Las chimeneas sirven de amarras.",
    de: "Weiße Lilien säumen die verschütteten Straßen. Schornsteine dienen als Poller.",
    fr: "Des lys blancs dessinent les rues ensevelies. Les cheminées servent de bornes d’amarrage.",
    zh: "白百合勾出深埋的街巷。烟囱成了系船桩。",
    jp: "白百合が埋もれた道を縁取る。煙突に舟をつなぐ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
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
  abilityFamilies: ["modify-force", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
