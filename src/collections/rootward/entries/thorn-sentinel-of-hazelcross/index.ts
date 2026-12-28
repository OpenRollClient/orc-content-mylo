import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "056",
  name: {
    en: "Thorn Sentinel of Hazelcross",
    es: "Centinela de espinas de Cruceavellano",
    de: "Dornenwache von Haselkreuz",
    fr: "Sentinelle des épines de Croix-Noisette",
    zh: "榛木关的荆棘哨兵",
    jp: "榛の辻の茨の歩哨",
  },
  flavor: {
    en: "Two roads cross on a living branch. The hedge shares her pulse.",
    es: "Dos caminos se cruzan en una rama viva. El seto late al ritmo de su corazón.",
    de: "Auf einem lebenden Ast kreuzen sich zwei Wege. Die Hecke teilt ihren Herzschlag.",
    fr: "Deux chemins se croisent sur une branche vivante. La haie bat au rythme de son cœur.",
    zh: "两条路在活树枝上交会。树篱与她的心脏一同跳动。",
    jp: "生きた枝の上で二つの道が交わる。生け垣が彼女と同じ鼓動を刻む。",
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
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
    {
      trigger: "block",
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
  abilityFamilies: ["generate-resource", "modify-force"],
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
