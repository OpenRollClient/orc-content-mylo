import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "053",
  name: {
    en: "Tide Scribe of Lantern Reach",
    es: "Escriba de mareas de Canalfarol",
    de: "Gezeitenschreiber von Laternenfleet",
    fr: "Scribe des marées de Port-Lanterne",
    zh: "灯河的记潮师",
    jp: "灯籠水路の潮の書記",
  },
  flavor: {
    en: "One lamp still burns underwater. The ink dries only at sea.",
    es: "Un farol sigue encendido bajo el agua. La tinta solo se seca en alta mar.",
    de: "Unter Wasser brennt noch eine Laterne. Die Tinte trocknet nur auf See.",
    fr: "Une lanterne brûle encore sous l’eau. L’encre ne sèche qu’en mer.",
    zh: "水下还有一盏灯亮着。墨迹只在海上才会干。",
    jp: "水底にまだ一つ灯がともる。墨が乾くのは海の上だけだ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 3,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
