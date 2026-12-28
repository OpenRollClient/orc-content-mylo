import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "063",
  name: {
    en: "Tuning Blade of Rimegate",
    es: "Hoja de diapasón de Puerta de Escarcha",
    de: "Stimmgabelklinge von Reiftor",
    fr: "Lame-diapason de Porte-Givre",
    zh: "霜关的音叉刃",
    jp: "霜ヶ関の音叉刀",
  },
  flavor: {
    en: "Frost seals the pass before sundown. The twin points sing a note apart.",
    es: "La escarcha sella el paso antes del ocaso. Las dos puntas cantan con un tono de diferencia.",
    de: "Noch vor Sonnenuntergang versiegelt Reif den Pass. Die Töne der beiden Spitzen liegen einen Ganzton auseinander.",
    fr: "Le givre scelle le col avant le couchant. Les deux pointes chantent à un ton d’écart.",
    zh: "天未黑，霜已封关。两枚刃尖的鸣声相差一个全音。",
    jp: "日暮れを待たず、霜が峠を閉ざす。二つの切っ先が全音違いで鳴る。",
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
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: [
    "weapon-attachment",
    "modify-force",
    "generate-resource",
    "damage-or-reflection",
  ],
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
