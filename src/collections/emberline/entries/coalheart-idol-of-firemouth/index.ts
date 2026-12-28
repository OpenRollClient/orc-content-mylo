import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "080",
  name: {
    en: "Coalheart Idol of Firemouth",
    es: "Ídolo de corazón de carbón de Bocafuego",
    de: "Kohlenherzidol von Feuerschlund",
    fr: "Idole au cœur de charbon de Gueule-de-Feu",
    zh: "火喉口的炭心神像",
    jp: "火吹き口の炭心の神像",
  },
  flavor: {
    en: "The mountain breathes through iron grates. Its chest glows before an eruption.",
    es: "La montaña respira por rejillas de hierro. Su pecho brilla antes de cada erupción.",
    de: "Der Berg atmet durch Eisengitter. Vor jedem Ausbruch glüht seine Brust.",
    fr: "La montagne respire à travers des grilles de fer. Sa poitrine rougeoie avant chaque éruption.",
    zh: "山峦透过铁栅呼吸。每次火山喷发前，神像胸口都会发亮。",
    jp: "山が鉄格子越しに息をする。噴火の前には胸が赤く光る。",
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
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
