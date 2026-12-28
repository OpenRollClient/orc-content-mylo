import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "089",
  name: {
    en: "Mirror Carp of Quiet Stairs",
    es: "Carpa de espejo de Gradas Mudas",
    de: "Spiegelkarpfen von Stillstiege",
    fr: "Carpe miroir de Marche-Muette",
    zh: "静阶的镜鲤",
    jp: "静寂の階の鏡鯉",
  },
  flavor: {
    en: "The last step leads into the sky. Each scale holds a different face.",
    es: "El último peldaño da al cielo. Cada escama guarda un rostro distinto.",
    de: "Die letzte Stufe führt in den Himmel. Jede Schuppe birgt ein anderes Gesicht.",
    fr: "La dernière marche débouche sur le ciel. Chaque écaille abrite un visage différent.",
    zh: "最后一级台阶通往天空。每片鳞都藏着不同的面孔。",
    jp: "最後の一段は空へ続く。鱗ごとに違う顔が映る。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "hero",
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
