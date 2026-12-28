import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "175",
  name: {
    en: "Tuning Blade of Bellrest",
    es: "Hoja de diapasón de Campanadormida",
    de: "Stimmgabelklinge von Glockenruh",
    fr: "Lame-diapason de Cloche-Dormante",
    zh: "眠钟寺的音叉刃",
    jp: "眠り鐘の音叉刀",
  },
  flavor: {
    en: "The monks buried the clappers in spring. The twin points sing a note apart.",
    es: "Los monjes enterraron los badajos en primavera. Las dos puntas cantan con un tono de diferencia.",
    de: "Im Frühling begruben die Mönche die Klöppel. Die Töne der beiden Spitzen liegen einen Ganzton auseinander.",
    fr: "Au printemps, les moines ont enterré les battants des cloches. Les deux pointes chantent à un ton d’écart.",
    zh: "僧人们在春天埋了钟舌。两枚刃尖的鸣声相差一个全音。",
    jp: "春、僧たちは鐘の舌を土に埋めた。二つの切っ先が全音違いで鳴る。",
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
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
