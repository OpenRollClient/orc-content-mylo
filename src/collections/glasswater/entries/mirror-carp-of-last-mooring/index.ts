import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "169",
  name: {
    en: "Mirror Carp of Last Mooring",
    es: "Carpa de espejo de Puerto Postrero",
    de: "Spiegelkarpfen von Endhafen",
    fr: "Carpe miroir de Dernière Amarre",
    zh: "终泊港的镜鲤",
    jp: "果ての船着場の鏡鯉",
  },
  flavor: {
    en: "Every rope bears a family knot. Each scale holds a different face.",
    es: "Cada cabo lleva el nudo de una familia. Cada escama guarda un rostro distinto.",
    de: "Jedes Tau trägt den Knoten einer Familie. Jede Schuppe birgt ein anderes Gesicht.",
    fr: "Chaque corde porte le nœud d’une famille. Chaque écaille abrite un visage différent.",
    zh: "每根缆绳都系着一家的绳结。每片鳞都藏着不同的面孔。",
    jp: "係留索の結び方は家ごとに違う。鱗ごとに違う顔が映る。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: ["Unblockable"],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 4,
  behavior: [
    {
      trigger: "damage-to-castle",
      goldCost: 0,
      operations: [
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
  abilityFamilies: ["draw", "damage-or-reflection", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
