import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "028",
  name: {
    en: "Stolen Refrain of Mirrordeep",
    es: "Estribillo robado de Lagunahonda",
    de: "Gestohlener Kehrreim von Spiegelgrund",
    fr: "Refrain volé de Lac-Miroir",
    zh: "镜底潭的失窃副歌",
    jp: "鏡ヶ淵の盗まれた旋律",
  },
  flavor: {
    en: "The lake still reflects the old bell tower. A stranger’s lips know the missing verse.",
    es: "El lago aún refleja el antiguo campanario. Unos labios ajenos conocen el verso perdido.",
    de: "Im See spiegelt sich noch der alte Glockenturm. Fremde Lippen kennen den verlorenen Vers.",
    fr: "Le lac reflète encore l’ancien clocher. Des lèvres inconnues connaissent le vers perdu.",
    zh: "湖里还映着旧钟楼。陌生人的双唇记得那句失落的歌词。",
    jp: "湖には今も昔の鐘楼が映る。見知らぬ人の唇が、消えた一節を覚えている。",
  },
  source: {
    collection: "hushvale",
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
          kind: "mill-self",
          amount: 2,
        },
        {
          kind: "mill-opponent",
          amount: 4,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
