import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "120",
  name: {
    en: "Thorn Sentinel of Thistlegate",
    es: "Centinela de espinas de Portacardos",
    de: "Dornenwache von Disteltor",
    fr: "Sentinelle des épines de Porte-Chardon",
    zh: "蓟门的荆棘哨兵",
    jp: "薊の門の茨の歩哨",
  },
  flavor: {
    en: "At dusk the gates fold like petals. The hedge shares her pulse.",
    es: "Al anochecer, las puertas se pliegan como pétalos. El seto late al ritmo de su corazón.",
    de: "Abends schließen sich die Tore wie Blütenblätter. Die Hecke teilt ihren Herzschlag.",
    fr: "Au crépuscule, les portes se replient comme des pétales. La haie bat au rythme de son cœur.",
    zh: "暮色中，城门像花瓣一样合拢。树篱与她的心脏一同跳动。",
    jp: "日暮れには門が花びらのように閉じる。生け垣が彼女と同じ鼓動を刻む。",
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
          restrictedKindFlags: ["Talisman"],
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
