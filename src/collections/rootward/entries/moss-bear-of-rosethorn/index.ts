import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "022",
  name: {
    en: "Moss Bear of Rosethorn",
    es: "Oso de musgo de Rosalzarza",
    de: "Moosbär von Rosendorn",
    fr: "Ours de mousse de Roncefleur",
    zh: "蔷棘堡的苔熊",
    jp: "茨の砦の苔の熊",
  },
  flavor: {
    en: "The watchtower blooms in winter. Its coat drinks the morning mist.",
    es: "La atalaya florece en invierno. Su pelaje bebe la bruma del alba.",
    de: "Der Wachturm blüht im Winter. Sein Fell trinkt den Morgennebel.",
    fr: "La tour de guet fleurit en hiver. Son pelage boit la brume du matin.",
    zh: "望楼在严冬开花。它的皮毛吸饱了晨雾。",
    jp: "冬になると物見塔に花が咲く。毛皮が朝霧を吸い込む。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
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
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
