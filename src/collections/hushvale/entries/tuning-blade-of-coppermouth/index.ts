import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "143",
  name: {
    en: "Tuning Blade of Coppermouth",
    es: "Hoja de diapasón de Bocacobre",
    de: "Stimmgabelklinge von Kupferschlund",
    fr: "Lame-diapason de Gueule-de-Cuivre",
    zh: "赤铜窟的音叉刃",
    jp: "赤銅洞の音叉刀",
  },
  flavor: {
    en: "Miners tap their news through the rock. The twin points sing a note apart.",
    es: "Los mineros se pasan noticias a golpes en la roca. Las dos puntas cantan con un tono de diferencia.",
    de: "Die Bergleute klopfen Nachrichten durchs Gestein. Die Töne der beiden Spitzen liegen einen Ganzton auseinander.",
    fr: "Les mineurs transmettent les nouvelles en frappant la roche. Les deux pointes chantent à un ton d’écart.",
    zh: "矿工敲着岩壁传消息。两枚刃尖的鸣声相差一个全音。",
    jp: "鉱夫は岩を叩いて便りを送る。二つの切っ先が全音違いで鳴る。",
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
