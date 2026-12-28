import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "015",
  name: {
    en: "Boarding Hook of Cinder Junction",
    es: "Garfio de abordaje de Cruce Ceniza",
    de: "Enterhaken von Aschenkreuz",
    fr: "Grappin d’abordage de Croisée des Cendres",
    zh: "灰烬枢纽的登车钩",
    jp: "灰の分岐点の乗り込み鉤",
  },
  flavor: {
    en: "Three rails vanish into black snow. The tip bears a hundred scratches.",
    es: "Tres rieles se pierden en la nieve negra. La punta lleva cien arañazos.",
    de: "Drei Schienen verlieren sich im schwarzen Schnee. Hundert Kratzer zieren die Spitze.",
    fr: "Trois rails disparaissent sous la neige noire. La pointe porte cent éraflures.",
    zh: "三条铁轨消失在黑雪中。钩尖布满了上百道划痕。",
    jp: "三本のレールが黒い雪に消える。鉤先には百もの傷が刻まれている。",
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
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
    },
  ],
  abilityFamilies: [
    "weapon-attachment",
    "modify-force",
    "mill",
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
