import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "016",
  name: {
    en: "Coalheart Idol of Cinder Junction",
    es: "Ídolo de corazón de carbón de Cruce Ceniza",
    de: "Kohlenherzidol von Aschenkreuz",
    fr: "Idole au cœur de charbon de Croisée des Cendres",
    zh: "灰烬枢纽的炭心神像",
    jp: "灰の分岐点の炭心の神像",
  },
  flavor: {
    en: "Three rails vanish into black snow. Its chest glows before an eruption.",
    es: "Tres rieles se pierden en la nieve negra. Su pecho brilla antes de cada erupción.",
    de: "Drei Schienen verlieren sich im schwarzen Schnee. Vor jedem Ausbruch glüht seine Brust.",
    fr: "Trois rails disparaissent sous la neige noire. Sa poitrine rougeoie avant chaque éruption.",
    zh: "三条铁轨消失在黑雪中。每次火山喷发前，神像胸口都会发亮。",
    jp: "三本のレールが黒い雪に消える。噴火の前には胸が赤く光る。",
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
  cost: 3,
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
      goldCost: 2,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
