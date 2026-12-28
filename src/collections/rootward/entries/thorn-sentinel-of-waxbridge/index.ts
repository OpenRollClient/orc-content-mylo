import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "072",
  name: {
    en: "Thorn Sentinel of Waxbridge",
    es: "Centinela de espinas de Puentecera",
    de: "Dornenwache von Wachsbrück",
    fr: "Sentinelle des épines de Pont-de-Cire",
    zh: "蜡桥的荆棘哨兵",
    jp: "蜜蝋橋の茨の歩哨",
  },
  flavor: {
    en: "The bees mend the bridge each night. The hedge shares her pulse.",
    es: "Las abejas reparan el puente cada noche. El seto late al ritmo de su corazón.",
    de: "Nachts flicken die Bienen die Brücke. Die Hecke teilt ihren Herzschlag.",
    fr: "Chaque nuit, les abeilles réparent le pont. La haie bat au rythme de son cœur.",
    zh: "每晚，蜜蜂都会修补桥面。树篱与她的心脏一同跳动。",
    jp: "夜ごと蜜蜂が橋を繕う。生け垣が彼女と同じ鼓動を刻む。",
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
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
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
  abilityFamilies: ["modify-force", "mill", "draw", "generate-resource"],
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
