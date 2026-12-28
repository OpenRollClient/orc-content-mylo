import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "035",
  name: {
    en: "Kiln Keeper of Coppercut",
    es: "Guardián del horno de Tajo Cobre",
    de: "Ofenhüter von Kupferklamm",
    fr: "Gardien du four de Faille de Cuivre",
    zh: "铜峡的守窑人",
    jp: "銅の峡谷の窯番",
  },
  flavor: {
    en: "Whistles echo for miles. A blue flame means good clay.",
    es: "Los silbatos resuenan a kilómetros. La llama azul anuncia buena arcilla.",
    de: "Die Pfiffe hallen kilometerweit. Blaue Flammen verraten guten Ton.",
    fr: "Les sifflets résonnent à des kilomètres. Une flamme bleue annonce une bonne argile.",
    zh: "汽笛声回荡数里。蓝色火苗是好陶土的兆头。",
    jp: "汽笛がはるか遠くまで響く。青い炎は良い土のしるしだ。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "dragon",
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
      ],
    },
  ],
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockUnblockable"],
  },
} satisfies IMythosOriginalEntry;
