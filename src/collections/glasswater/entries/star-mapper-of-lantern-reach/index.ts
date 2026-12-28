import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "056",
  name: {
    en: "Star Mapper of Lantern Reach",
    es: "Cartógrafa estelar de Canalfarol",
    de: "Sternenkartografin von Laternenfleet",
    fr: "Cartographe céleste de Port-Lanterne",
    zh: "灯河的星图师",
    jp: "灯籠水路の星図描き",
  },
  flavor: {
    en: "One lamp still burns underwater. The stars below are older.",
    es: "Un farol sigue encendido bajo el agua. Las estrellas de abajo son más antiguas.",
    de: "Unter Wasser brennt noch eine Laterne. Die Sterne in der Tiefe sind älter.",
    fr: "Une lanterne brûle encore sous l’eau. Les étoiles d’en bas sont plus anciennes.",
    zh: "水下还有一盏灯亮着。水下的星辰更为古老。",
    jp: "水底にまだ一つ灯がともる。水底の星のほうが古い。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-if-alone",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
