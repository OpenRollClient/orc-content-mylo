import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "088",
  name: {
    en: "Thorn Sentinel of Redbark",
    es: "Centinela de espinas de Cortezaroja",
    de: "Dornenwache von Rotrinde",
    fr: "Sentinelle des épines de Rouge-Écorce",
    zh: "赤皮村的荆棘哨兵",
    jp: "赤樹の村の茨の歩哨",
  },
  flavor: {
    en: "The infirmary smells of hot resin. The hedge shares her pulse.",
    es: "La enfermería huele a resina caliente. El seto late al ritmo de su corazón.",
    de: "Die Krankenstube duftet nach warmem Harz. Die Hecke teilt ihren Herzschlag.",
    fr: "L’infirmerie sent la résine chaude. La haie bat au rythme de son cœur.",
    zh: "医舍里弥漫着热树脂的清香。树篱与她的心脏一同跳动。",
    jp: "療養所には温めた樹脂の香りが漂う。生け垣が彼女と同じ鼓動を刻む。",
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
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Totem"],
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
