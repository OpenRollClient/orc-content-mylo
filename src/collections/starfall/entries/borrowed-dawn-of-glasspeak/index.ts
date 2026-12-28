import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "013",
  name: {
    en: "Borrowed Dawn of Glasspeak",
    es: "Alba prestada de Picocristal",
    de: "Geliehener Morgen von Glasgipfel",
    fr: "Aube empruntée de Pic-de-Verre",
    zh: "琉璃峰的借来的黎明",
    jp: "硝子峰の借りた夜明け",
  },
  flavor: {
    en: "The summit was once a lens. The east brightens a second time.",
    es: "La cima fue una lente. El este se ilumina por segunda vez.",
    de: "Der Gipfel war einst eine Linse. Im Osten wird es zum zweiten Mal hell.",
    fr: "Le sommet était jadis une lentille. L’est s’éclaire une seconde fois.",
    zh: "山巅曾是一枚透镜。东方第二次亮了起来。",
    jp: "山頂はかつて一枚のレンズだった。東の空が二度目の光に染まる。",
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
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
