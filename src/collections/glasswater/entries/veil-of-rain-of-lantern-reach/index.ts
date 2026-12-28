import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "061",
  name: {
    en: "Veil of Rain of Lantern Reach",
    es: "Velo de lluvia de Canalfarol",
    de: "Regenschleier von Laternenfleet",
    fr: "Voile de pluie de Port-Lanterne",
    zh: "灯河的雨幕术",
    jp: "灯籠水路の雨の帳",
  },
  flavor: {
    en: "One lamp still burns underwater. Raindrops blur the border between worlds.",
    es: "Un farol sigue encendido bajo el agua. La lluvia desdibuja la frontera entre mundos.",
    de: "Unter Wasser brennt noch eine Laterne. Regen verwischt die Grenze zwischen den Welten.",
    fr: "Une lanterne brûle encore sous l’eau. La pluie brouille la frontière entre les mondes.",
    zh: "水下还有一盏灯亮着。雨滴模糊了两界的边界。",
    jp: "水底にまだ一つ灯がともる。雨粒が世界の境をぼかす。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
