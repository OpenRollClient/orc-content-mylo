import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "073",
  name: {
    en: "Mirror Carp of Tideglass",
    es: "Carpa de espejo de Mareavidrio",
    de: "Spiegelkarpfen von Flutglas",
    fr: "Carpe miroir de Verremarée",
    zh: "潮镜台的镜鲤",
    jp: "潮鏡台の鏡鯉",
  },
  flavor: {
    en: "Each tide uncovers another mirror. Each scale holds a different face.",
    es: "Cada marea descubre otro espejo. Cada escama guarda un rostro distinto.",
    de: "Jede Flut legt einen weiteren Spiegel frei. Jede Schuppe birgt ein anderes Gesicht.",
    fr: "Chaque marée découvre un autre miroir. Chaque écaille abrite un visage différent.",
    zh: "每次潮来，又有一面镜子显露。每片鳞都藏着不同的面孔。",
    jp: "潮が動くたび、また一枚の鏡が現れる。鱗ごとに違う顔が映る。",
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
      ],
    },
  ],
  abilityFamilies: ["draw", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
