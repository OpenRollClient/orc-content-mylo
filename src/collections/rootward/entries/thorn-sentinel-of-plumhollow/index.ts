import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "040",
  name: {
    en: "Thorn Sentinel of Plumhollow",
    es: "Centinela de espinas de Ciruelabaja",
    de: "Dornenwache von Pflaumengrund",
    fr: "Sentinelle des épines de Valprune",
    zh: "梅谷的荆棘哨兵",
    jp: "梅の谷の茨の歩哨",
  },
  flavor: {
    en: "A single plum tree shades the market. The hedge shares her pulse.",
    es: "Un solo ciruelo da sombra al mercado. El seto late al ritmo de su corazón.",
    de: "Ein einziger Pflaumenbaum beschattet den Markt. Die Hecke teilt ihren Herzschlag.",
    fr: "Un seul prunier ombrage le marché. La haie bat au rythme de son cœur.",
    zh: "一株梅树为整座集市遮阴。树篱与她的心脏一同跳动。",
    jp: "一本の梅の木が市場をすっぽり覆う。生け垣が彼女と同じ鼓動を刻む。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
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
  abilityFamilies: ["draw", "modify-force"],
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
