import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "101",
  name: {
    en: "Comet Hound of Brassfall",
    es: "Sabueso de cometas de Salto de Latón",
    de: "Kometenhund von Messingfall",
    fr: "Limier des comètes de Chute-de-Laiton",
    zh: "黄铜瀑的追彗犬",
    jp: "真鍮の滝の彗星猟犬",
  },
  flavor: {
    en: "Broken clockwork clogs the waterfall. Its nose follows a trail of iron.",
    es: "Engranajes rotos atascan la cascada. Su olfato sigue un rastro de hierro.",
    de: "Zerbrochene Zahnräder stauen den Wasserfall. Seine Nase folgt einer Spur von Eisen.",
    fr: "Des rouages brisés obstruent la cascade. Son flair le guide sur une piste de fer.",
    zh: "破碎的齿轮堵住了瀑布。它循着铁腥味一路追踪。",
    jp: "壊れた歯車が滝の流れをせき止める。鉄の匂いを追って走る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "titan",
  printedKeywords: [],
  force: 3,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
