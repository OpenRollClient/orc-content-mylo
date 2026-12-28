import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "006",
  name: {
    en: "Moss Bear of Bellpear",
    es: "Oso de musgo de Peraclara",
    de: "Moosbär von Glockenbirn",
    fr: "Ours de mousse de Bellepoire",
    zh: "铃梨镇的苔熊",
    jp: "鐘梨の里の苔の熊",
  },
  flavor: {
    en: "The pears chime at every step. Its coat drinks the morning mist.",
    es: "Las peras repican a cada paso. Su pelaje bebe la bruma del alba.",
    de: "Bei jedem Schritt läuten die Birnen. Sein Fell trinkt den Morgennebel.",
    fr: "À chaque pas, les poires tintent. Son pelage boit la brume du matin.",
    zh: "城每走一步，梨子便叮当作响。它的皮毛吸饱了晨雾。",
    jp: "都が歩くたびに梨が鳴る。毛皮が朝霧を吸い込む。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: [],
  force: 1,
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
          kind: "draw",
          amount: 2,
          fromZones: "castle",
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
  abilityFamilies: ["mill", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
