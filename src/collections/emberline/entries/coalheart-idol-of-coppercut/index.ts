import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "048",
  name: {
    en: "Coalheart Idol of Coppercut",
    es: "Ídolo de corazón de carbón de Tajo Cobre",
    de: "Kohlenherzidol von Kupferklamm",
    fr: "Idole au cœur de charbon de Faille de Cuivre",
    zh: "铜峡的炭心神像",
    jp: "銅の峡谷の炭心の神像",
  },
  flavor: {
    en: "Whistles echo for miles. Its chest glows before an eruption.",
    es: "Los silbatos resuenan a kilómetros. Su pecho brilla antes de cada erupción.",
    de: "Die Pfiffe hallen kilometerweit. Vor jedem Ausbruch glüht seine Brust.",
    fr: "Les sifflets résonnent à des kilomètres. Sa poitrine rougeoie avant chaque éruption.",
    zh: "汽笛声回荡数里。每次火山喷发前，神像胸口都会发亮。",
    jp: "汽笛がはるか遠くまで響く。噴火の前には胸が赤く光る。",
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
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "draw",
          amount: 3,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["mill", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
