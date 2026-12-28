import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "083",
  name: {
    en: "Kiln Keeper of Redspan",
    es: "Guardián del horno de Puente Rojo",
    de: "Ofenhüter von Rotbrück",
    fr: "Gardien du four de Pont-Rouge",
    zh: "赤桥的守窑人",
    jp: "赤橋の窯番",
  },
  flavor: {
    en: "Lava flows beneath the sleepers. A blue flame means good clay.",
    es: "La lava fluye bajo los durmientes. La llama azul anuncia buena arcilla.",
    de: "Unter den Schwellen fließt Lava. Blaue Flammen verraten guten Ton.",
    fr: "La lave coule sous les traverses. Une flamme bleue annonce une bonne argile.",
    zh: "岩浆在枕木下流淌。蓝色火苗是好陶土的兆头。",
    jp: "枕木の下を溶岩が流れる。青い炎は良い土のしるしだ。",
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
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockUnblockable"],
  },
} satisfies IMythosOriginalEntry;
