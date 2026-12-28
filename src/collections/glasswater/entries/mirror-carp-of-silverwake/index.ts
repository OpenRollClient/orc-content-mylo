import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "041",
  name: {
    en: "Mirror Carp of Silverwake",
    es: "Carpa de espejo de Surcoplata",
    de: "Spiegelkarpfen von Silberwasser",
    fr: "Carpe miroir de Sillage-d’Argent",
    zh: "银波湾的镜鲤",
    jp: "銀波の入江の鏡鯉",
  },
  flavor: {
    en: "Oars write silver across the dark. Each scale holds a different face.",
    es: "Los remos trazan plata en la oscuridad. Cada escama guarda un rostro distinto.",
    de: "Ruder zeichnen Silber ins Dunkel. Jede Schuppe birgt ein anderes Gesicht.",
    fr: "Les rames tracent des traits d’argent dans le noir. Chaque écaille abrite un visage différent.",
    zh: "船桨在夜色里划出银痕。每片鳞都藏着不同的面孔。",
    jp: "櫂が闇に銀の筋を引く。鱗ごとに違う顔が映る。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "hero",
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
