import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "223",
  name: {
    en: "Tuning Blade of Threadbridge",
    es: "Hoja de diapasón de Puente de Hilo",
    de: "Stimmgabelklinge von Fadenbrück",
    fr: "Lame-diapason de Pont-de-Fil",
    zh: "一丝桥的音叉刃",
    jp: "糸橋の音叉刀",
  },
  flavor: {
    en: "The ropes hum above a mile of mist. The twin points sing a note apart.",
    es: "Las cuerdas zumban sobre un abismo de niebla. Las dos puntas cantan con un tono de diferencia.",
    de: "Über dem Nebelabgrund summen die Seile. Die Töne der beiden Spitzen liegen einen Ganzton auseinander.",
    fr: "Les cordes vibrent au-dessus d’un gouffre de brume. Les deux pointes chantent à un ton d’écart.",
    zh: "绳索在万丈雾海上嗡鸣。两枚刃尖的鸣声相差一个全音。",
    jp: "深い霧の谷に吊り縄の唸りが響く。二つの切っ先が全音違いで鳴る。",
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
