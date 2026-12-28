import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "141",
  name: {
    en: "Borrowed Dawn of Ghostcomb",
    es: "Alba prestada de Cresta Fantasma",
    de: "Geliehener Morgen von Geisterkamm",
    fr: "Aube empruntée de Crête Fantôme",
    zh: "幽灵岭的借来的黎明",
    jp: "幻の尾根の借りた夜明け",
  },
  flavor: {
    en: "Wind whistles through a row of empty towers. The east brightens a second time.",
    es: "El viento silba entre torres vacías. El este se ilumina por segunda vez.",
    de: "Der Wind pfeift durch leere Türme. Im Osten wird es zum zweiten Mal hell.",
    fr: "Le vent siffle entre les tours désertes. L’est s’éclaire une seconde fois.",
    zh: "风穿过一排空塔，发出长啸。东方第二次亮了起来。",
    jp: "無人の塔の間で風がうなる。東の空が二度目の光に染まる。",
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
          restrictedKindFlags: ["Weapon"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
