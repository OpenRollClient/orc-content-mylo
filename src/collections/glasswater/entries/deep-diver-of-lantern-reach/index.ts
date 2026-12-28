import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "052",
  name: {
    en: "Deep Diver of Lantern Reach",
    es: "Buzo del abismo de Canalfarol",
    de: "Tiefentaucher von Laternenfleet",
    fr: "Plongeur des abysses de Port-Lanterne",
    zh: "灯河的深潜者",
    jp: "灯籠水路の深淵の潜り手",
  },
  flavor: {
    en: "One lamp still burns underwater. A single tug means home.",
    es: "Un farol sigue encendido bajo el agua. Un tirón significa volver a casa.",
    de: "Unter Wasser brennt noch eine Laterne. Ein Ruck heißt Heimkehr.",
    fr: "Une lanterne brûle encore sous l’eau. Une secousse signifie le retour.",
    zh: "水下还有一盏灯亮着。拉一下绳子，就是回家。",
    jp: "水底にまだ一つ灯がともる。綱を一度引けば帰還の合図だ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: ["Fury"],
  force: 1,
  rarity: "courtier",
  kind: "ally",
  cost: 2,
  behavior: [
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
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
