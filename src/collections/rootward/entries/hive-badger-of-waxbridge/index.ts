import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "073",
  name: {
    en: "Hive Badger of Waxbridge",
    es: "Tejón de la colmena de Puentecera",
    de: "Bienenstockdachs von Wachsbrück",
    fr: "Blaireau des ruches de Pont-de-Cire",
    zh: "蜡桥的蜂巢獾",
    jp: "蜜蝋橋の蜂守の穴熊",
  },
  flavor: {
    en: "The bees mend the bridge each night. The swarm sleeps beneath its ribs.",
    es: "Las abejas reparan el puente cada noche. El enjambre duerme bajo sus costillas.",
    de: "Nachts flicken die Bienen die Brücke. Unter seinen Rippen schläft der Schwarm.",
    fr: "Chaque nuit, les abeilles réparent le pont. L’essaim dort sous ses côtes.",
    zh: "每晚，蜜蜂都会修补桥面。蜂群在它的肋骨下安睡。",
    jp: "夜ごと蜜蜂が橋を繕う。肋骨の内側で蜂の群れが眠る。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "defender",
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
