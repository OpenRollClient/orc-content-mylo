import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "025",
  name: {
    en: "Hive Badger of Rosethorn",
    es: "Tejón de la colmena de Rosalzarza",
    de: "Bienenstockdachs von Rosendorn",
    fr: "Blaireau des ruches de Roncefleur",
    zh: "蔷棘堡的蜂巢獾",
    jp: "茨の砦の蜂守の穴熊",
  },
  flavor: {
    en: "The watchtower blooms in winter. The swarm sleeps beneath its ribs.",
    es: "La atalaya florece en invierno. El enjambre duerme bajo sus costillas.",
    de: "Der Wachturm blüht im Winter. Unter seinen Rippen schläft der Schwarm.",
    fr: "La tour de guet fleurit en hiver. L’essaim dort sous ses côtes.",
    zh: "望楼在严冬开花。蜂群在它的肋骨下安睡。",
    jp: "冬になると物見塔に花が咲く。肋骨の内側で蜂の群れが眠る。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "defender",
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
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
    {
      trigger: "damage-to-castle",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["attack-or-block", "mill", "generate-resource", "draw"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
