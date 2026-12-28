import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "100",
  name: {
    en: "Root Navigator of Graftford",
    es: "Guía de raíces de Vadoinjerto",
    de: "Wurzellotse von Pfropffurt",
    fr: "Pilote des racines de Guégreffe",
    zh: "接枝渡的引根师",
    jp: "接ぎ木の渡しの根の水先案内人",
  },
  flavor: {
    en: "Old roots still remember the riverbed. He steers by tapping the oldest root.",
    es: "Las raíces viejas aún recuerdan el cauce. Marca el rumbo con golpes en la raíz más vieja.",
    de: "Alte Wurzeln kennen noch das Flussbett. Er klopft den Kurs auf die älteste Wurzel.",
    fr: "Les vieilles racines se souviennent encore du lit de la rivière. Il indique le cap en tapotant la plus vieille racine.",
    zh: "老根还记得河床的模样。他轻叩最老的树根，为城指路。",
    jp: "古い根は今も川床を覚えている。最古の根を叩いて進路を伝える。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 1,
  rarity: "courtier",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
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
  abilityFamilies: ["modify-force", "damage-or-reflection", "draw"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-with-weapon",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
