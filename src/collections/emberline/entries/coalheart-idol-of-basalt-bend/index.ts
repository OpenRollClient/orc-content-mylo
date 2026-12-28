import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "064",
  name: {
    en: "Coalheart Idol of Basalt Bend",
    es: "Ídolo de corazón de carbón de Curvabasalto",
    de: "Kohlenherzidol von Basaltbogen",
    fr: "Idole au cœur de charbon de Boucle de Basalte",
    zh: "玄武岩弯道的炭心神像",
    jp: "玄武岩のカーブの炭心の神像",
  },
  flavor: {
    en: "The gorge swallows the last carriage first. Its chest glows before an eruption.",
    es: "La quebrada se traga primero el último vagón. Su pecho brilla antes de cada erupción.",
    de: "Die Schlucht verschluckt den letzten Wagen zuerst. Vor jedem Ausbruch glüht seine Brust.",
    fr: "Le ravin avale le dernier wagon en premier. Sa poitrine rougeoie avant chaque éruption.",
    zh: "峡谷先吞下末节车厢。每次火山喷发前，神像胸口都会发亮。",
    jp: "谷は最後尾の車両からのみ込む。噴火の前には胸が赤く光る。",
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
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "damage-or-reflection", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
