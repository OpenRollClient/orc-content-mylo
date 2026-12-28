import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "003",
  name: {
    en: "Kiln Keeper of Cinder Junction",
    es: "Guardián del horno de Cruce Ceniza",
    de: "Ofenhüter von Aschenkreuz",
    fr: "Gardien du four de Croisée des Cendres",
    zh: "灰烬枢纽的守窑人",
    jp: "灰の分岐点の窯番",
  },
  flavor: {
    en: "Three rails vanish into black snow. A blue flame means good clay.",
    es: "Tres rieles se pierden en la nieve negra. La llama azul anuncia buena arcilla.",
    de: "Drei Schienen verlieren sich im schwarzen Schnee. Blaue Flammen verraten guten Ton.",
    fr: "Trois rails disparaissent sous la neige noire. Une flamme bleue annonce une bonne argile.",
    zh: "三条铁轨消失在黑雪中。蓝色火苗是好陶土的兆头。",
    jp: "三本のレールが黒い雪に消える。青い炎は良い土のしるしだ。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
          duration: "turn",
        },
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
