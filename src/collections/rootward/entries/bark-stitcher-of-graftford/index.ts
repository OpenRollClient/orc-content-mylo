import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "106",
  name: {
    en: "Bark Stitcher of Graftford",
    es: "Costurera de cortezas de Vadoinjerto",
    de: "Rindennäherin von Pfropffurt",
    fr: "Couturière des écorces de Guégreffe",
    zh: "接枝渡的缝树师",
    jp: "接ぎ木の渡しの樹皮の縫い手",
  },
  flavor: {
    en: "Old roots still remember the riverbed. A silk seam marks each healed split.",
    es: "Las raíces viejas aún recuerdan el cauce. Una costura de seda señala cada grieta cerrada.",
    de: "Alte Wurzeln kennen noch das Flussbett. Eine Seidennaht zeichnet jeden verheilten Riss nach.",
    fr: "Les vieilles racines se souviennent encore du lit de la rivière. Un fil de soie marque chaque fente refermée.",
    zh: "老根还记得河床的模样。每道愈合的裂口都留着一线蚕丝。",
    jp: "古い根は今も川床を覚えている。塞がった裂け目には絹の縫い目が残る。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 3,
  rarity: "royal",
  kind: "ally",
  cost: 4,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
    {
      trigger: "attack",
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
  abilityFamilies: ["damage-or-reflection", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "other-own-lineage",
        lineage: "defender",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;
