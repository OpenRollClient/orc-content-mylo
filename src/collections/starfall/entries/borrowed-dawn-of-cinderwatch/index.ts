import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "045",
  name: {
    en: "Borrowed Dawn of Cinderwatch",
    es: "Alba prestada de Vigía Gris",
    de: "Geliehener Morgen von Aschenwacht",
    fr: "Aube empruntée de Guet-de-Cendre",
    zh: "烬望台的借来的黎明",
    jp: "灰の見張り台の借りた夜明け",
  },
  flavor: {
    en: "Ash fills the old telescope. The east brightens a second time.",
    es: "La ceniza llena el viejo telescopio. El este se ilumina por segunda vez.",
    de: "Das alte Fernrohr ist voller Asche. Im Osten wird es zum zweiten Mal hell.",
    fr: "Le vieux télescope est plein de cendres. L’est s’éclaire une seconde fois.",
    zh: "旧望远镜里积满了灰烬。东方第二次亮了起来。",
    jp: "古い望遠鏡には灰が詰まっている。東の空が二度目の光に染まる。",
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
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
