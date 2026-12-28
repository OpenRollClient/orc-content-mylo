import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "057",
  name: {
    en: "Hive Badger of Hazelcross",
    es: "Tejón de la colmena de Cruceavellano",
    de: "Bienenstockdachs von Haselkreuz",
    fr: "Blaireau des ruches de Croix-Noisette",
    zh: "榛木关的蜂巢獾",
    jp: "榛の辻の蜂守の穴熊",
  },
  flavor: {
    en: "Two roads cross on a living branch. The swarm sleeps beneath its ribs.",
    es: "Dos caminos se cruzan en una rama viva. El enjambre duerme bajo sus costillas.",
    de: "Auf einem lebenden Ast kreuzen sich zwei Wege. Unter seinen Rippen schläft der Schwarm.",
    fr: "Deux chemins se croisent sur une branche vivante. L’essaim dort sous ses côtes.",
    zh: "两条路在活树枝上交会。蜂群在它的肋骨下安睡。",
    jp: "生きた枝の上で二つの道が交わる。肋骨の内側で蜂の群れが眠る。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: ["Unblockable"],
  force: 3,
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
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
    {
      trigger: "damage-to-castle",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: [
    "attack-or-block",
    "mill",
    "generate-resource",
    "damage-or-reflection",
  ],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
