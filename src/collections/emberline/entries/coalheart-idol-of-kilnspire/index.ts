import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "032",
  name: {
    en: "Coalheart Idol of Kilnspire",
    es: "Ídolo de corazón de carbón de Torrefuego",
    de: "Kohlenherzidol von Ofenturm",
    fr: "Idole au cœur de charbon de Tour-Fournaise",
    zh: "窑塔的炭心神像",
    jp: "窯の塔の炭心の神像",
  },
  flavor: {
    en: "The bricks still glow at midnight. Its chest glows before an eruption.",
    es: "Los ladrillos aún brillan a medianoche. Su pecho brilla antes de cada erupción.",
    de: "Um Mitternacht glühen die Ziegel noch. Vor jedem Ausbruch glüht seine Brust.",
    fr: "Les briques rougeoient encore à minuit. Sa poitrine rougeoie avant chaque éruption.",
    zh: "午夜时砖块仍泛着红光。每次火山喷发前，神像胸口都会发亮。",
    jp: "真夜中も煉瓦は赤く光る。噴火の前には胸が赤く光る。",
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
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "mill", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
