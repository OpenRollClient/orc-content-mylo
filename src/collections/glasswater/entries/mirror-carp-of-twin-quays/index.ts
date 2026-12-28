import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "121",
  name: {
    en: "Mirror Carp of Twin Quays",
    es: "Carpa de espejo de Muelles Gemelos",
    de: "Spiegelkarpfen von Zwillingskai",
    fr: "Carpe miroir de Quai-Jumeau",
    zh: "双栈埠的镜鲤",
    jp: "双子波止場の鏡鯉",
  },
  flavor: {
    en: "Only one quay casts a shadow. Each scale holds a different face.",
    es: "Solo un muelle proyecta sombra. Cada escama guarda un rostro distinto.",
    de: "Nur ein Kai wirft einen Schatten. Jede Schuppe birgt ein anderes Gesicht.",
    fr: "Un seul quai projette une ombre. Chaque écaille abrite un visage différent.",
    zh: "只有一座码头投下影子。每片鳞都藏着不同的面孔。",
    jp: "影があるのは片方の岸壁だけだ。鱗ごとに違う顔が映る。",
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
