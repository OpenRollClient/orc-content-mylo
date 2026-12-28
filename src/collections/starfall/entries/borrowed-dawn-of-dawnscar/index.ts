import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "157",
  name: {
    en: "Borrowed Dawn of Dawnscar",
    es: "Alba prestada de Cicatriz del Alba",
    de: "Geliehener Morgen von Morgennarbe",
    fr: "Aube empruntée de Cicatrice du Jour",
    zh: "晓痕谷的借来的黎明",
    jp: "暁の傷跡の借りた夜明け",
  },
  flavor: {
    en: "The crater still glows before sunrise. The east brightens a second time.",
    es: "El cráter aún brilla antes del amanecer. El este se ilumina por segunda vez.",
    de: "Vor Sonnenaufgang glüht der Krater noch immer. Im Osten wird es zum zweiten Mal hell.",
    fr: "Le cratère luit encore avant l’aube. L’est s’éclaire une seconde fois.",
    zh: "日出前，陨坑仍泛着微光。东方第二次亮了起来。",
    jp: "日の出前には今も隕石孔が光る。東の空が二度目の光に染まる。",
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
          restrictedKindFlags: ["Talisman"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
