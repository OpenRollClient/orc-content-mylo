import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "207",
  name: {
    en: "Tuning Blade of Thorncourt",
    es: "Hoja de diapasón de Patio de Zarzas",
    de: "Stimmgabelklinge von Dornhof",
    fr: "Lame-diapason de Cour-des-Ronces",
    zh: "荆棘庭的音叉刃",
    jp: "茨の庭の音叉刀",
  },
  flavor: {
    en: "The judges fine the thrushes every dawn. The twin points sing a note apart.",
    es: "Los jueces multan a los zorzales cada amanecer. Las dos puntas cantan con un tono de diferencia.",
    de: "Jeden Morgen verhängen die Richter Geldstrafen gegen die Drosseln. Die Töne der beiden Spitzen liegen einen Ganzton auseinander.",
    fr: "Chaque matin, les juges mettent les grives à l’amende. Les deux pointes chantent à un ton d’écart.",
    zh: "每天清晨，法官都给画眉鸟开罚单。两枚刃尖的鸣声相差一个全音。",
    jp: "毎朝、裁判官はツグミに罰金を科す。二つの切っ先が全音違いで鳴る。",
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
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
    {
      trigger: "block",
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
  abilityFamilies: [
    "weapon-attachment",
    "modify-force",
    "generate-resource",
    "draw",
  ],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
