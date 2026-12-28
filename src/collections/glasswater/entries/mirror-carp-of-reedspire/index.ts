import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "025",
  name: {
    en: "Mirror Carp of Reedspire",
    es: "Carpa de espejo de Torrejunco",
    de: "Spiegelkarpfen von Schilfturm",
    fr: "Carpe miroir de Tour-Roseau",
    zh: "芦苇塔的镜鲤",
    jp: "葦の塔の鏡鯉",
  },
  flavor: {
    en: "Herons nest above the flood line. Each scale holds a different face.",
    es: "Las garzas anidan sobre la marca de la crecida. Cada escama guarda un rostro distinto.",
    de: "Reiher nisten über der Hochwassermarke. Jede Schuppe birgt ein anderes Gesicht.",
    fr: "Les hérons nichent au-dessus du niveau des crues. Chaque écaille abrite un visage différent.",
    zh: "苍鹭在洪痕上方筑巢。每片鳞都藏着不同的面孔。",
    jp: "水の跡より高く、サギが巣を編む。鱗ごとに違う顔が映る。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "faerie",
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
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
