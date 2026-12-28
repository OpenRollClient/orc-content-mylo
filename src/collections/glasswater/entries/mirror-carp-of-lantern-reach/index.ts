import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "057",
  name: {
    en: "Mirror Carp of Lantern Reach",
    es: "Carpa de espejo de Canalfarol",
    de: "Spiegelkarpfen von Laternenfleet",
    fr: "Carpe miroir de Port-Lanterne",
    zh: "灯河的镜鲤",
    jp: "灯籠水路の鏡鯉",
  },
  flavor: {
    en: "One lamp still burns underwater. Each scale holds a different face.",
    es: "Un farol sigue encendido bajo el agua. Cada escama guarda un rostro distinto.",
    de: "Unter Wasser brennt noch eine Laterne. Jede Schuppe birgt ein anderes Gesicht.",
    fr: "Une lanterne brûle encore sous l’eau. Chaque écaille abrite un visage différent.",
    zh: "水下还有一盏灯亮着。每片鳞都藏着不同的面孔。",
    jp: "水底にまだ一つ灯がともる。鱗ごとに違う顔が映る。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: ["Unblockable"],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 5,
  behavior: [
    {
      trigger: "damage-to-castle",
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
  abilityFamilies: ["draw", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
