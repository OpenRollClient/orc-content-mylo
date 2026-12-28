import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "024",
  name: {
    en: "Thorn Sentinel of Rosethorn",
    es: "Centinela de espinas de Rosalzarza",
    de: "Dornenwache von Rosendorn",
    fr: "Sentinelle des épines de Roncefleur",
    zh: "蔷棘堡的荆棘哨兵",
    jp: "茨の砦の茨の歩哨",
  },
  flavor: {
    en: "The watchtower blooms in winter. The hedge shares her pulse.",
    es: "La atalaya florece en invierno. El seto late al ritmo de su corazón.",
    de: "Der Wachturm blüht im Winter. Die Hecke teilt ihren Herzschlag.",
    fr: "La tour de guet fleurit en hiver. La haie bat au rythme de son cœur.",
    zh: "望楼在严冬开花。树篱与她的心脏一同跳动。",
    jp: "冬になると物見塔に花が咲く。生け垣が彼女と同じ鼓動を刻む。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: [],
  force: 4,
  rarity: "courtier",
  kind: "ally",
  cost: 5,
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
        condition: "self-if-alone",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
