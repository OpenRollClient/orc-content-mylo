import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "095",
  name: {
    en: "Boarding Hook of Redspan",
    es: "Garfio de abordaje de Puente Rojo",
    de: "Enterhaken von Rotbrück",
    fr: "Grappin d’abordage de Pont-Rouge",
    zh: "赤桥的登车钩",
    jp: "赤橋の乗り込み鉤",
  },
  flavor: {
    en: "Lava flows beneath the sleepers. The tip bears a hundred scratches.",
    es: "La lava fluye bajo los durmientes. La punta lleva cien arañazos.",
    de: "Unter den Schwellen fließt Lava. Hundert Kratzer zieren die Spitze.",
    fr: "La lave coule sous les traverses. La pointe porte cent éraflures.",
    zh: "岩浆在枕木下流淌。钩尖布满了上百道划痕。",
    jp: "枕木の下を溶岩が流れる。鉤先には百もの傷が刻まれている。",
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
  cost: 3,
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
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
