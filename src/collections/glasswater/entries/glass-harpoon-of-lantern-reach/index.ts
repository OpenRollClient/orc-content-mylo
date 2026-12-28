import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "063",
  name: {
    en: "Glass Harpoon of Lantern Reach",
    es: "Arpón de cristal de Canalfarol",
    de: "Glasharpune von Laternenfleet",
    fr: "Harpon de verre de Port-Lanterne",
    zh: "灯河的琉璃鱼叉",
    jp: "灯籠水路の硝子の銛",
  },
  flavor: {
    en: "One lamp still burns underwater. Its point catches the moon.",
    es: "Un farol sigue encendido bajo el agua. Su punta atrapa la luna.",
    de: "Unter Wasser brennt noch eine Laterne. Die Spitze fängt den Mond ein.",
    fr: "Une lanterne brûle encore sous l’eau. Sa pointe accroche la lune.",
    zh: "水下还有一盏灯亮着。叉尖挑起一轮月。",
    jp: "水底にまだ一つ灯がともる。刃先が月を捉える。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "weapon",
  cost: 4,
  behavior: [
    {
      trigger: "bearer-attack",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: [
    "modify-force",
    "weapon-attachment",
    "mill",
    "draw",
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
