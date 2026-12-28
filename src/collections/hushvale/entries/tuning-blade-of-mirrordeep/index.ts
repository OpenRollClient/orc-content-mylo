import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "031",
  name: {
    en: "Tuning Blade of Mirrordeep",
    es: "Hoja de diapasón de Lagunahonda",
    de: "Stimmgabelklinge von Spiegelgrund",
    fr: "Lame-diapason de Lac-Miroir",
    zh: "镜底潭的音叉刃",
    jp: "鏡ヶ淵の音叉刀",
  },
  flavor: {
    en: "The lake still reflects the old bell tower. The twin points sing a note apart.",
    es: "El lago aún refleja el antiguo campanario. Las dos puntas cantan con un tono de diferencia.",
    de: "Im See spiegelt sich noch der alte Glockenturm. Die Töne der beiden Spitzen liegen einen Ganzton auseinander.",
    fr: "Le lac reflète encore l’ancien clocher. Les deux pointes chantent à un ton d’écart.",
    zh: "湖里还映着旧钟楼。两枚刃尖的鸣声相差一个全音。",
    jp: "湖には今も昔の鐘楼が映る。二つの切っ先が全音違いで鳴る。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "weapon",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
    {
      trigger: "bearer-attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-bearer-force",
          amount: 1,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "weapon-attachment", "generate-resource"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 2,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
