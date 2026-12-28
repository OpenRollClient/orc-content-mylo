import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "101",
  name: {
    en: "Graft Keeper of Graftford",
    es: "Guardiana de injertos de Vadoinjerto",
    de: "Hüterin der Pfropfreiser von Pfropffurt",
    fr: "Gardienne des greffes de Guégreffe",
    zh: "接枝渡的护枝人",
    jp: "接ぎ木の渡しの接ぎ穂の番人",
  },
  flavor: {
    en: "Old roots still remember the riverbed. She carries the last twig of a lost grove.",
    es: "Las raíces viejas aún recuerdan el cauce. Custodia la última ramita de un bosque perdido.",
    de: "Alte Wurzeln kennen noch das Flussbett. Sie trägt den letzten Zweig eines verschwundenen Hains.",
    fr: "Les vieilles racines se souviennent encore du lit de la rivière. Elle porte le dernier rameau d’un bosquet disparu.",
    zh: "老根还记得河床的模样。她随身带着故林仅存的一根嫩枝。",
    jp: "古い根は今も川床を覚えている。失われた森の最後の小枝を携えている。",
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
  cost: 2,
  behavior: [
    {
      trigger: "destroyed",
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
