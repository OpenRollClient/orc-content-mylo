import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "061",
  name: {
    en: "Borrowed Dawn of Blue Meridian",
    es: "Alba prestada de Meridiano Azul",
    de: "Geliehener Morgen von Blaumeridian",
    fr: "Aube empruntée de Méridien Bleu",
    zh: "蓝子午线的借来的黎明",
    jp: "青の子午線の借りた夜明け",
  },
  flavor: {
    en: "A cobalt line divides the ruins. The east brightens a second time.",
    es: "Una línea de cobalto divide las ruinas. El este se ilumina por segunda vez.",
    de: "Eine kobaltblaue Linie teilt die Ruinen. Im Osten wird es zum zweiten Mal hell.",
    fr: "Un trait bleu cobalt divise les ruines. L’est s’éclaire une seconde fois.",
    zh: "一道钴蓝色的线横贯废墟。东方第二次亮了起来。",
    jp: "瑠璃色の線が廃墟を二分する。東の空が二度目の光に染まる。",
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
  cost: 4,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 3,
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
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
