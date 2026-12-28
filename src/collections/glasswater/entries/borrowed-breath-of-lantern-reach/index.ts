import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "059",
  name: {
    en: "Borrowed Breath of Lantern Reach",
    es: "Aliento prestado de Canalfarol",
    de: "Geborgter Atem von Laternenfleet",
    fr: "Souffle emprunté de Port-Lanterne",
    zh: "灯河的借息术",
    jp: "灯籠水路の借りた息",
  },
  flavor: {
    en: "One lamp still burns underwater. Two hearts share one breath.",
    es: "Un farol sigue encendido bajo el agua. Dos corazones comparten un aliento.",
    de: "Unter Wasser brennt noch eine Laterne. Zwei Herzen teilen einen Atemzug.",
    fr: "Une lanterne brûle encore sous l’eau. Deux cœurs partagent un souffle.",
    zh: "水下还有一盏灯亮着。两颗心共用一口气。",
    jp: "水底にまだ一つ灯がともる。二つの心臓が一息を分け合う。",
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
          amount: 3,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
