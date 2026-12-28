import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "128",
  name: {
    en: "Broken Astrolabe of Vesper Quay",
    es: "Astrolabio roto de Muelle Vespertino",
    de: "Zerbrochenes Astrolabium von Abendkai",
    fr: "Astrolabe brisé de Quai du Soir",
    zh: "暮光码头的破碎星盘",
    jp: "夕暮れの埠頭の壊れた星盤",
  },
  flavor: {
    en: "The last ships dock above the clouds. One ring still turns by itself.",
    es: "Las últimas naves atracan sobre las nubes. Un anillo todavía gira solo.",
    de: "Die letzten Schiffe legen über den Wolken an. Ein Ring dreht sich noch von selbst.",
    fr: "Les derniers navires accostent au-dessus des nuages. Un anneau tourne encore tout seul.",
    zh: "末班船停靠在云层之上。仍有一圈铜环自行转动。",
    jp: "最終便は雲の上に着く。一つの環だけが今もひとりでに回る。",
  },
  source: {
    collection: "starfall",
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
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
