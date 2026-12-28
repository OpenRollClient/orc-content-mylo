import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "159",
  name: {
    en: "Tuning Blade of Foxwalk",
    es: "Hoja de diapasón de Senda del Zorro",
    de: "Stimmgabelklinge von Fuchssteg",
    fr: "Lame-diapason de Passe-Renard",
    zh: "狐栈道的音叉刃",
    jp: "狐の渡りの音叉刀",
  },
  flavor: {
    en: "One loose plank betrays every footstep. The twin points sing a note apart.",
    es: "Una tabla suelta delata cada paso. Las dos puntas cantan con un tono de diferencia.",
    de: "Eine lose Planke verrät jeden Schritt. Die Töne der beiden Spitzen liegen einen Ganzton auseinander.",
    fr: "Une planche mal fixée trahit chaque pas. Les deux pointes chantent à un ton d’écart.",
    zh: "一块松动的木板让每一步都无所遁形。两枚刃尖的鸣声相差一个全音。",
    jp: "緩んだ板が一歩ごとに鳴る。二つの切っ先が全音違いで鳴る。",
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
          restrictedKindFlags: ["Totem"],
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
