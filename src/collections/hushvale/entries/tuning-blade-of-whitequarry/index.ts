import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "191",
  name: {
    en: "Tuning Blade of Whitequarry",
    es: "Hoja de diapasón de Canterablanca",
    de: "Stimmgabelklinge von Weißbruch",
    fr: "Lame-diapason de Taille-Blanche",
    zh: "白石场的音叉刃",
    jp: "白石切場の音叉刀",
  },
  flavor: {
    en: "Chisel marks record the first ban on music. The twin points sing a note apart.",
    es: "Las marcas del cincel recuerdan la primera prohibición de la música. Las dos puntas cantan con un tono de diferencia.",
    de: "Im Stein steht noch das erste Musikverbot. Die Töne der beiden Spitzen liegen einen Ganzton auseinander.",
    fr: "Le premier édit contre la musique reste gravé dans la pierre. Les deux pointes chantent à un ton d’écart.",
    zh: "第一道禁乐令还刻在石上。两枚刃尖的鸣声相差一个全音。",
    jp: "最初の音楽禁止令が今も岩に刻まれている。二つの切っ先が全音違いで鳴る。",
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
