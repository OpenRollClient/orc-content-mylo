import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "015",
  name: {
    en: "Tuning Blade of Crookspire",
    es: "Hoja de diapasón de Picotorcido",
    de: "Stimmgabelklinge von Krummspitz",
    fr: "Lame-diapason de Pic-Courbe",
    zh: "曲峰塔的音叉刃",
    jp: "曲がり峰の音叉刀",
  },
  flavor: {
    en: "The tower leans in to listen. The twin points sing a note apart.",
    es: "La torre se inclina para escuchar. Las dos puntas cantan con un tono de diferencia.",
    de: "Der Turm neigt sich, um zu lauschen. Die Töne der beiden Spitzen liegen einen Ganzton auseinander.",
    fr: "La tour se penche pour écouter. Les deux pointes chantent à un ton d’écart.",
    zh: "高塔侧身倾听。两枚刃尖的鸣声相差一个全音。",
    jp: "塔は耳を澄ませて身を傾ける。二つの切っ先が全音違いで鳴る。",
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
          restrictedKindFlags: ["Ally"],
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
