import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "041",
  name: {
    en: "Hive Badger of Plumhollow",
    es: "Tejón de la colmena de Ciruelabaja",
    de: "Bienenstockdachs von Pflaumengrund",
    fr: "Blaireau des ruches de Valprune",
    zh: "梅谷的蜂巢獾",
    jp: "梅の谷の蜂守の穴熊",
  },
  flavor: {
    en: "A single plum tree shades the market. The swarm sleeps beneath its ribs.",
    es: "Un solo ciruelo da sombra al mercado. El enjambre duerme bajo sus costillas.",
    de: "Ein einziger Pflaumenbaum beschattet den Markt. Unter seinen Rippen schläft der Schwarm.",
    fr: "Un seul prunier ombrage le marché. L’essaim dort sous ses côtes.",
    zh: "一株梅树为整座集市遮阴。蜂群在它的肋骨下安睡。",
    jp: "一本の梅の木が市場をすっぽり覆う。肋骨の内側で蜂の群れが眠る。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "priest",
  printedKeywords: ["Unblockable"],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 4,
  behavior: [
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
  abilityFamilies: ["draw", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
