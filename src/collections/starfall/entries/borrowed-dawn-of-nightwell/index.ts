import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "029",
  name: {
    en: "Borrowed Dawn of Nightwell",
    es: "Alba prestada de Pozonoche",
    de: "Geliehener Morgen von Nachtbrunn",
    fr: "Aube empruntée de Puits-de-Nuit",
    zh: "夜井的借来的黎明",
    jp: "夜の井戸の借りた夜明け",
  },
  flavor: {
    en: "Stars shine in the well at noon. The east brightens a second time.",
    es: "Las estrellas brillan en el pozo a mediodía. El este se ilumina por segunda vez.",
    de: "Mittags leuchten Sterne im Brunnen. Im Osten wird es zum zweiten Mal hell.",
    fr: "À midi, des étoiles brillent dans le puits. L’est s’éclaire une seconde fois.",
    zh: "正午，井中仍有星光。东方第二次亮了起来。",
    jp: "真昼でも井戸の中に星が光る。東の空が二度目の光に染まる。",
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
          restrictedKindFlags: ["Talisman"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
