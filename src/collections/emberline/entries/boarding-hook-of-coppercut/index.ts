import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "047",
  name: {
    en: "Boarding Hook of Coppercut",
    es: "Garfio de abordaje de Tajo Cobre",
    de: "Enterhaken von Kupferklamm",
    fr: "Grappin d’abordage de Faille de Cuivre",
    zh: "铜峡的登车钩",
    jp: "銅の峡谷の乗り込み鉤",
  },
  flavor: {
    en: "Whistles echo for miles. The tip bears a hundred scratches.",
    es: "Los silbatos resuenan a kilómetros. La punta lleva cien arañazos.",
    de: "Die Pfiffe hallen kilometerweit. Hundert Kratzer zieren die Spitze.",
    fr: "Les sifflets résonnent à des kilomètres. La pointe porte cent éraflures.",
    zh: "汽笛声回荡数里。钩尖布满了上百道划痕。",
    jp: "汽笛がはるか遠くまで響く。鉤先には百もの傷が刻まれている。",
  },
  source: {
    collection: "emberline",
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
    "weapon-attachment",
    "modify-force",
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
