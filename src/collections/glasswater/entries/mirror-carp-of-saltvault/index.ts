import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "105",
  name: {
    en: "Mirror Carp of Saltvault",
    es: "Carpa de espejo de Bóvedasal",
    de: "Spiegelkarpfen von Salzgewölbe",
    fr: "Carpe miroir de Voûte-Saline",
    zh: "盐窖的镜鲤",
    jp: "塩の蔵の鏡鯉",
  },
  flavor: {
    en: "Names bloom in salt on the walls. Each scale holds a different face.",
    es: "Brotan nombres de sal en los muros. Cada escama guarda un rostro distinto.",
    de: "An den Wänden blühen Namen aus Salz. Jede Schuppe birgt ein anderes Gesicht.",
    fr: "Des noms de sel fleurissent sur les murs. Chaque écaille abrite un visage différent.",
    zh: "盐花在墙上结成一个个名字。每片鳞都藏着不同的面孔。",
    jp: "壁に塩が浮き、人の名を描く。鱗ごとに違う顔が映る。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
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
