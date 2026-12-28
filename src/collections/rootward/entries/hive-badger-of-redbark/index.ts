import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "089",
  name: {
    en: "Hive Badger of Redbark",
    es: "Tejón de la colmena de Cortezaroja",
    de: "Bienenstockdachs von Rotrinde",
    fr: "Blaireau des ruches de Rouge-Écorce",
    zh: "赤皮村的蜂巢獾",
    jp: "赤樹の村の蜂守の穴熊",
  },
  flavor: {
    en: "The infirmary smells of hot resin. The swarm sleeps beneath its ribs.",
    es: "La enfermería huele a resina caliente. El enjambre duerme bajo sus costillas.",
    de: "Die Krankenstube duftet nach warmem Harz. Unter seinen Rippen schläft der Schwarm.",
    fr: "L’infirmerie sent la résine chaude. L’essaim dort sous ses côtes.",
    zh: "医舍里弥漫着热树脂的清香。蜂群在它的肋骨下安睡。",
    jp: "療養所には温めた樹脂の香りが漂う。肋骨の内側で蜂の群れが眠る。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "priest",
  printedKeywords: ["Unblockable"],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 5,
  behavior: [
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
  abilityFamilies: ["draw", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
