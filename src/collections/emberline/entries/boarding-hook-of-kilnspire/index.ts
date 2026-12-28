import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "031",
  name: {
    en: "Boarding Hook of Kilnspire",
    es: "Garfio de abordaje de Torrefuego",
    de: "Enterhaken von Ofenturm",
    fr: "Grappin d’abordage de Tour-Fournaise",
    zh: "窑塔的登车钩",
    jp: "窯の塔の乗り込み鉤",
  },
  flavor: {
    en: "The bricks still glow at midnight. The tip bears a hundred scratches.",
    es: "Los ladrillos aún brillan a medianoche. La punta lleva cien arañazos.",
    de: "Um Mitternacht glühen die Ziegel noch. Hundert Kratzer zieren die Spitze.",
    fr: "Les briques rougeoient encore à minuit. La pointe porte cent éraflures.",
    zh: "午夜时砖块仍泛着红光。钩尖布满了上百道划痕。",
    jp: "真夜中も煉瓦は赤く光る。鉤先には百もの傷が刻まれている。",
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
  cost: 2,
  behavior: [
    {
      trigger: "bearer-attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-bearer-force",
          amount: 1,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "weapon-attachment"],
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
