import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "009",
  name: {
    en: "Hive Badger of Bellpear",
    es: "Tejón de la colmena de Peraclara",
    de: "Bienenstockdachs von Glockenbirn",
    fr: "Blaireau des ruches de Bellepoire",
    zh: "铃梨镇的蜂巢獾",
    jp: "鐘梨の里の蜂守の穴熊",
  },
  flavor: {
    en: "The pears chime at every step. The swarm sleeps beneath its ribs.",
    es: "Las peras repican a cada paso. El enjambre duerme bajo sus costillas.",
    de: "Bei jedem Schritt läuten die Birnen. Unter seinen Rippen schläft der Schwarm.",
    fr: "À chaque pas, les poires tintent. L’essaim dort sous ses côtes.",
    zh: "城每走一步，梨子便叮当作响。蜂群在它的肋骨下安睡。",
    jp: "都が歩くたびに梨が鳴る。肋骨の内側で蜂の群れが眠る。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: ["Unblockable"],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 4,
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
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
    {
      trigger: "damage-to-castle",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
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
    "draw",
    "damage-or-reflection",
  ],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
