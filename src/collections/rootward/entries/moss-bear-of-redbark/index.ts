import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "086",
  name: {
    en: "Moss Bear of Redbark",
    es: "Oso de musgo de Cortezaroja",
    de: "Moosbär von Rotrinde",
    fr: "Ours de mousse de Rouge-Écorce",
    zh: "赤皮村的苔熊",
    jp: "赤樹の村の苔の熊",
  },
  flavor: {
    en: "The infirmary smells of hot resin. Its coat drinks the morning mist.",
    es: "La enfermería huele a resina caliente. Su pelaje bebe la bruma del alba.",
    de: "Die Krankenstube duftet nach warmem Harz. Sein Fell trinkt den Morgennebel.",
    fr: "L’infirmerie sent la résine chaude. Son pelage boit la brume du matin.",
    zh: "医舍里弥漫着热树脂的清香。它的皮毛吸饱了晨雾。",
    jp: "療養所には温めた樹脂の香りが漂う。毛皮が朝霧を吸い込む。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "priest",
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
  abilityFamilies: ["mill", "damage-or-reflection", "attack-or-block"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockMultiple"],
  },
} satisfies IMythosOriginalEntry;
