import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "104",
  name: {
    en: "Thorn Sentinel of Graftford",
    es: "Centinela de espinas de Vadoinjerto",
    de: "Dornenwache von Pfropffurt",
    fr: "Sentinelle des épines de Guégreffe",
    zh: "接枝渡的荆棘哨兵",
    jp: "接ぎ木の渡しの茨の歩哨",
  },
  flavor: {
    en: "Old roots still remember the riverbed. The hedge shares her pulse.",
    es: "Las raíces viejas aún recuerdan el cauce. El seto late al ritmo de su corazón.",
    de: "Alte Wurzeln kennen noch das Flussbett. Die Hecke teilt ihren Herzschlag.",
    fr: "Les vieilles racines se souviennent encore du lit de la rivière. La haie bat au rythme de son cœur.",
    zh: "老根还记得河床的模样。树篱与她的心脏一同跳动。",
    jp: "古い根は今も川床を覚えている。生け垣が彼女と同じ鼓動を刻む。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "priest",
  printedKeywords: [],
  force: 3,
  rarity: "courtier",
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
  abilityFamilies: ["damage-or-reflection", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-if-alone",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
