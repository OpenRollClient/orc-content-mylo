import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "096",
  name: {
    en: "Coalheart Idol of Redspan",
    es: "Ídolo de corazón de carbón de Puente Rojo",
    de: "Kohlenherzidol von Rotbrück",
    fr: "Idole au cœur de charbon de Pont-Rouge",
    zh: "赤桥的炭心神像",
    jp: "赤橋の炭心の神像",
  },
  flavor: {
    en: "Lava flows beneath the sleepers. Its chest glows before an eruption.",
    es: "La lava fluye bajo los durmientes. Su pecho brilla antes de cada erupción.",
    de: "Unter den Schwellen fließt Lava. Vor jedem Ausbruch glüht seine Brust.",
    fr: "La lave coule sous les traverses. Sa poitrine rougeoie avant chaque éruption.",
    zh: "岩浆在枕木下流淌。每次火山喷发前，神像胸口都会发亮。",
    jp: "枕木の下を溶岩が流れる。噴火の前には胸が赤く光る。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "totem",
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
