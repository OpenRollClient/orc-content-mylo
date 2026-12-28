import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "008",
  name: {
    en: "Thorn Sentinel of Bellpear",
    es: "Centinela de espinas de Peraclara",
    de: "Dornenwache von Glockenbirn",
    fr: "Sentinelle des épines de Bellepoire",
    zh: "铃梨镇的荆棘哨兵",
    jp: "鐘梨の里の茨の歩哨",
  },
  flavor: {
    en: "The pears chime at every step. The hedge shares her pulse.",
    es: "Las peras repican a cada paso. El seto late al ritmo de su corazón.",
    de: "Bei jedem Schritt läuten die Birnen. Die Hecke teilt ihren Herzschlag.",
    fr: "À chaque pas, les poires tintent. La haie bat au rythme de son cœur.",
    zh: "城每走一步，梨子便叮当作响。树篱与她的心脏一同跳动。",
    jp: "都が歩くたびに梨が鳴る。生け垣が彼女と同じ鼓動を刻む。",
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
          amount: 1,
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
