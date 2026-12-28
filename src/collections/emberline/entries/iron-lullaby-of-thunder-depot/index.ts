import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "126",
  name: {
    en: "Iron Lullaby of Thunder Depot",
    es: "Arrullo de hierro de Patio Trueno",
    de: "Eisernes Wiegenlied von Donnerhof",
    fr: "Berceuse de fer de Gare-Tonnerre",
    zh: "雷鸣车场的铁之摇篮曲",
    jp: "雷鳴車庫の鉄の子守歌",
  },
  flavor: {
    en: "Rumbling begins long before the first train. Even the rivets fall silent.",
    es: "El estruendo se adelanta al primer tren. Hasta los remaches callan.",
    de: "Lange vor dem ersten Zug beginnt das Grollen. Selbst die Nieten verstummen.",
    fr: "Le grondement précède de loin le premier train. Même les rivets se taisent.",
    zh: "头班车未到，轰鸣早已响起。连铆钉也安静下来。",
    jp: "始発のはるか前から地鳴りがする。リベットさえも静まる。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "royal",
  kind: "talisman",
  cost: 4,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 3,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 1,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
