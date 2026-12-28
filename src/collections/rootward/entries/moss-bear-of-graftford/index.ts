import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "102",
  name: {
    en: "Moss Bear of Graftford",
    es: "Oso de musgo de Vadoinjerto",
    de: "Moosbär von Pfropffurt",
    fr: "Ours de mousse de Guégreffe",
    zh: "接枝渡的苔熊",
    jp: "接ぎ木の渡しの苔の熊",
  },
  flavor: {
    en: "Old roots still remember the riverbed. Its coat drinks the morning mist.",
    es: "Las raíces viejas aún recuerdan el cauce. Su pelaje bebe la bruma del alba.",
    de: "Alte Wurzeln kennen noch das Flussbett. Sein Fell trinkt den Morgennebel.",
    fr: "Les vieilles racines se souviennent encore du lit de la rivière. Son pelage boit la brume du matin.",
    zh: "老根还记得河床的模样。它的皮毛吸饱了晨雾。",
    jp: "古い根は今も川床を覚えている。毛皮が朝霧を吸い込む。",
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
          kind: "draw",
          amount: 1,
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
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
