import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "105",
  name: {
    en: "Hive Badger of Graftford",
    es: "Tejón de la colmena de Vadoinjerto",
    de: "Bienenstockdachs von Pfropffurt",
    fr: "Blaireau des ruches de Guégreffe",
    zh: "接枝渡的蜂巢獾",
    jp: "接ぎ木の渡しの蜂守の穴熊",
  },
  flavor: {
    en: "Old roots still remember the riverbed. The swarm sleeps beneath its ribs.",
    es: "Las raíces viejas aún recuerdan el cauce. El enjambre duerme bajo sus costillas.",
    de: "Alte Wurzeln kennen noch das Flussbett. Unter seinen Rippen schläft der Schwarm.",
    fr: "Les vieilles racines se souviennent encore du lit de la rivière. L’essaim dort sous ses côtes.",
    zh: "老根还记得河床的模样。蜂群在它的肋骨下安睡。",
    jp: "古い根は今も川床を覚えている。肋骨の内側で蜂の群れが眠る。",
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
          restrictedKindFlags: ["Weapon"],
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
      ],
    },
  ],
  abilityFamilies: ["attack-or-block", "mill", "generate-resource", "draw"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
