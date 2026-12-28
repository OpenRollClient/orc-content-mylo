import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "021",
  name: {
    en: "Tune Smuggler of Mirrordeep",
    es: "Contrabandista de melodías de Lagunahonda",
    de: "Melodienschmuggler von Spiegelgrund",
    fr: "Contrebandier de mélodies de Lac-Miroir",
    zh: "镜底潭的贩曲客",
    jp: "鏡ヶ淵の旋律の密売人",
  },
  flavor: {
    en: "The lake still reflects the old bell tower. He slips a waltz past the gates in a cough.",
    es: "El lago aún refleja el antiguo campanario. Esconde un vals en una tos para cruzar la puerta.",
    de: "Im See spiegelt sich noch der alte Glockenturm. Mit einem Husten schmuggelt er einen Walzer durchs Tor.",
    fr: "Le lac reflète encore l’ancien clocher. Il cache une valse dans une quinte de toux pour franchir la porte.",
    zh: "湖里还映着旧钟楼。他咳嗽一声，把一支圆舞曲夹带进城。",
    jp: "湖には今も昔の鐘楼が映る。咳にワルツを忍ばせて門をくぐる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "challenger",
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
