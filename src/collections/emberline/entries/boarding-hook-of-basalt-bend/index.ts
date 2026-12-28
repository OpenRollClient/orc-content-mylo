import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "063",
  name: {
    en: "Boarding Hook of Basalt Bend",
    es: "Garfio de abordaje de Curvabasalto",
    de: "Enterhaken von Basaltbogen",
    fr: "Grappin d’abordage de Boucle de Basalte",
    zh: "玄武岩弯道的登车钩",
    jp: "玄武岩のカーブの乗り込み鉤",
  },
  flavor: {
    en: "The gorge swallows the last carriage first. The tip bears a hundred scratches.",
    es: "La quebrada se traga primero el último vagón. La punta lleva cien arañazos.",
    de: "Die Schlucht verschluckt den letzten Wagen zuerst. Hundert Kratzer zieren die Spitze.",
    fr: "Le ravin avale le dernier wagon en premier. La pointe porte cent éraflures.",
    zh: "峡谷先吞下末节车厢。钩尖布满了上百道划痕。",
    jp: "谷は最後尾の車両からのみ込む。鉤先には百もの傷が刻まれている。",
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
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
