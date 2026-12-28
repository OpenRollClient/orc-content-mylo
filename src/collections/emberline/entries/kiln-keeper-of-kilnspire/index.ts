import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "019",
  name: {
    en: "Kiln Keeper of Kilnspire",
    es: "Guardián del horno de Torrefuego",
    de: "Ofenhüter von Ofenturm",
    fr: "Gardien du four de Tour-Fournaise",
    zh: "窑塔的守窑人",
    jp: "窯の塔の窯番",
  },
  flavor: {
    en: "The bricks still glow at midnight. A blue flame means good clay.",
    es: "Los ladrillos aún brillan a medianoche. La llama azul anuncia buena arcilla.",
    de: "Um Mitternacht glühen die Ziegel noch. Blaue Flammen verraten guten Ton.",
    fr: "Les briques rougeoient encore à minuit. Une flamme bleue annonce une bonne argile.",
    zh: "午夜时砖块仍泛着红光。蓝色火苗是好陶土的兆头。",
    jp: "真夜中も煉瓦は赤く光る。青い炎は良い土のしるしだ。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "challenger",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 1,
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
