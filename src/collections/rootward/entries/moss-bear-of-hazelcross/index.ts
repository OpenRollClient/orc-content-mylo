import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "054",
  name: {
    en: "Moss Bear of Hazelcross",
    es: "Oso de musgo de Cruceavellano",
    de: "Moosbär von Haselkreuz",
    fr: "Ours de mousse de Croix-Noisette",
    zh: "榛木关的苔熊",
    jp: "榛の辻の苔の熊",
  },
  flavor: {
    en: "Two roads cross on a living branch. Its coat drinks the morning mist.",
    es: "Dos caminos se cruzan en una rama viva. Su pelaje bebe la bruma del alba.",
    de: "Auf einem lebenden Ast kreuzen sich zwei Wege. Sein Fell trinkt den Morgennebel.",
    fr: "Deux chemins se croisent sur une branche vivante. Son pelage boit la brume du matin.",
    zh: "两条路在活树枝上交会。它的皮毛吸饱了晨雾。",
    jp: "生きた枝の上で二つの道が交わる。毛皮が朝霧を吸い込む。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 4,
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
      usesPerTurn: 1,
    },
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
