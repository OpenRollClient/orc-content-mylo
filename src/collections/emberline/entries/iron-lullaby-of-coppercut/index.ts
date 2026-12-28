import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "046",
  name: {
    en: "Iron Lullaby of Coppercut",
    es: "Arrullo de hierro de Tajo Cobre",
    de: "Eisernes Wiegenlied von Kupferklamm",
    fr: "Berceuse de fer de Faille de Cuivre",
    zh: "铜峡的铁之摇篮曲",
    jp: "銅の峡谷の鉄の子守歌",
  },
  flavor: {
    en: "Whistles echo for miles. Even the rivets fall silent.",
    es: "Los silbatos resuenan a kilómetros. Hasta los remaches callan.",
    de: "Die Pfiffe hallen kilometerweit. Selbst die Nieten verstummen.",
    fr: "Les sifflets résonnent à des kilomètres. Même les rivets se taisent.",
    zh: "汽笛声回荡数里。连铆钉也安静下来。",
    jp: "汽笛がはるか遠くまで響く。リベットさえも静まる。",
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
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 1,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
