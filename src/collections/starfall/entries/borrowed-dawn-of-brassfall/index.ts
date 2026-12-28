import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "109",
  name: {
    en: "Borrowed Dawn of Brassfall",
    es: "Alba prestada de Salto de Latón",
    de: "Geliehener Morgen von Messingfall",
    fr: "Aube empruntée de Chute-de-Laiton",
    zh: "黄铜瀑的借来的黎明",
    jp: "真鍮の滝の借りた夜明け",
  },
  flavor: {
    en: "Broken clockwork clogs the waterfall. The east brightens a second time.",
    es: "Engranajes rotos atascan la cascada. El este se ilumina por segunda vez.",
    de: "Zerbrochene Zahnräder stauen den Wasserfall. Im Osten wird es zum zweiten Mal hell.",
    fr: "Des rouages brisés obstruent la cascade. L’est s’éclaire une seconde fois.",
    zh: "破碎的齿轮堵住了瀑布。东方第二次亮了起来。",
    jp: "壊れた歯車が滝の流れをせき止める。東の空が二度目の光に染まる。",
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
          restrictedKindFlags: ["Ally"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
