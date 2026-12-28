import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "121",
  name: {
    en: "Hive Badger of Thistlegate",
    es: "Tejón de la colmena de Portacardos",
    de: "Bienenstockdachs von Disteltor",
    fr: "Blaireau des ruches de Porte-Chardon",
    zh: "蓟门的蜂巢獾",
    jp: "薊の門の蜂守の穴熊",
  },
  flavor: {
    en: "At dusk the gates fold like petals. The swarm sleeps beneath its ribs.",
    es: "Al anochecer, las puertas se pliegan como pétalos. El enjambre duerme bajo sus costillas.",
    de: "Abends schließen sich die Tore wie Blütenblätter. Unter seinen Rippen schläft der Schwarm.",
    fr: "Au crépuscule, les portes se replient comme des pétales. L’essaim dort sous ses côtes.",
    zh: "暮色中，城门像花瓣一样合拢。蜂群在它的肋骨下安睡。",
    jp: "日暮れには門が花びらのように閉じる。肋骨の内側で蜂の群れが眠る。",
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
