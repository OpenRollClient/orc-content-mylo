import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "062",
  name: {
    en: "Homeward Call of Lantern Reach",
    es: "Llamado del hogar de Canalfarol",
    de: "Heimatruf von Laternenfleet",
    fr: "Appel du foyer de Port-Lanterne",
    zh: "灯河的归家咒",
    jp: "灯籠水路の帰郷の呼び声",
  },
  flavor: {
    en: "One lamp still burns underwater. A familiar whistle crosses the water.",
    es: "Un farol sigue encendido bajo el agua. Un silbido familiar cruza el agua.",
    de: "Unter Wasser brennt noch eine Laterne. Ein vertrauter Pfiff klingt übers Wasser.",
    fr: "Une lanterne brûle encore sous l’eau. Un sifflement familier traverse les eaux.",
    zh: "水下还有一盏灯亮着。熟悉的口哨声掠过水面。",
    jp: "水底にまだ一つ灯がともる。懐かしい口笛が水面を渡る。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "royal",
  kind: "talisman",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 2,
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
