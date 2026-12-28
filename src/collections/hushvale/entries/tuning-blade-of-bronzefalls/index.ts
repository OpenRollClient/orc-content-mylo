import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "079",
  name: {
    en: "Tuning Blade of Bronzefalls",
    es: "Hoja de diapasón de Salto de Bronce",
    de: "Stimmgabelklinge von Bronzefall",
    fr: "Lame-diapason de Saut de Bronze",
    zh: "鸣铜瀑的音叉刃",
    jp: "鳴金滝の音叉刀",
  },
  flavor: {
    en: "The waterfall covers a hundred songs. The twin points sing a note apart.",
    es: "La cascada disimula cien canciones. Las dos puntas cantan con un tono de diferencia.",
    de: "Der Wasserfall übertönt hundert Lieder. Die Töne der beiden Spitzen liegen einen Ganzton auseinander.",
    fr: "La cascade couvre cent chansons. Les deux pointes chantent à un ton d’écart.",
    zh: "瀑声掩住百首歌。两枚刃尖的鸣声相差一个全音。",
    jp: "滝音が百の歌をかき消す。二つの切っ先が全音違いで鳴る。",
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
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
