import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "058",
  name: {
    en: "Bridge Mender of Lantern Reach",
    es: "Reparador de puentes de Canalfarol",
    de: "Brückenbauer von Laternenfleet",
    fr: "Raccommodeur de ponts de Port-Lanterne",
    zh: "灯河的修桥匠",
    jp: "灯籠水路の橋直し",
  },
  flavor: {
    en: "One lamp still burns underwater. Even a single plank can reunite families.",
    es: "Un farol sigue encendido bajo el agua. Basta un tablón para reunir a una familia.",
    de: "Unter Wasser brennt noch eine Laterne. Ein Brett kann Familien wieder vereinen.",
    fr: "Une lanterne brûle encore sous l’eau. Une planche suffit parfois à réunir une famille.",
    zh: "水下还有一盏灯亮着。一块木板也能让家人团聚。",
    jp: "水底にまだ一つ灯がともる。板一枚で家族が再会することもある。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: [],
  force: 4,
  rarity: "royal",
  kind: "ally",
  cost: 5,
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
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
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
        condition: "other-own-lineage",
        lineage: "faerie",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;
