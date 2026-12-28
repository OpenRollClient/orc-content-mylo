import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "125",
  name: {
    en: "Borrowed Dawn of Vesper Quay",
    es: "Alba prestada de Muelle Vespertino",
    de: "Geliehener Morgen von Abendkai",
    fr: "Aube empruntée de Quai du Soir",
    zh: "暮光码头的借来的黎明",
    jp: "夕暮れの埠頭の借りた夜明け",
  },
  flavor: {
    en: "The last ships dock above the clouds. The east brightens a second time.",
    es: "Las últimas naves atracan sobre las nubes. El este se ilumina por segunda vez.",
    de: "Die letzten Schiffe legen über den Wolken an. Im Osten wird es zum zweiten Mal hell.",
    fr: "Les derniers navires accostent au-dessus des nuages. L’est s’éclaire une seconde fois.",
    zh: "末班船停靠在云层之上。东方第二次亮了起来。",
    jp: "最終便は雲の上に着く。東の空が二度目の光に染まる。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 2,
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
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Totem"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
