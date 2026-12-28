import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "054",
  name: {
    en: "Rescue Otter of Lantern Reach",
    es: "Nutria de rescate de Canalfarol",
    de: "Rettungsotter von Laternenfleet",
    fr: "Loutre de sauvetage de Port-Lanterne",
    zh: "灯河的救援水獭",
    jp: "灯籠水路の救助カワウソ",
  },
  flavor: {
    en: "One lamp still burns underwater. Small teeth hold the lifeline fast.",
    es: "Un farol sigue encendido bajo el agua. Dientes pequeños sujetan la cuerda de rescate.",
    de: "Unter Wasser brennt noch eine Laterne. Kleine Zähne halten die Rettungsleine fest.",
    fr: "Une lanterne brûle encore sous l’eau. De petites dents agrippent la corde de secours.",
    zh: "水下还有一盏灯亮着。小小的牙齿紧咬救生绳。",
    jp: "水底にまだ一つ灯がともる。小さな歯が命綱を離さない。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "attack-or-block"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockMultiple"],
  },
} satisfies IMythosOriginalEntry;
