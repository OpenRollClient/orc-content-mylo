import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "093",
  name: {
    en: "Borrowed Dawn of Moonrift",
    es: "Alba prestada de Grietaluna",
    de: "Geliehener Morgen von Mondspalt",
    fr: "Aube empruntée de Faille-Lune",
    zh: "月隙峡的借来的黎明",
    jp: "月裂きの峡谷の借りた夜明け",
  },
  flavor: {
    en: "Half a dome hangs over the ravine. The east brightens a second time.",
    es: "Media cúpula cuelga sobre el barranco. El este se ilumina por segunda vez.",
    de: "Eine halbe Kuppel hängt über der Schlucht. Im Osten wird es zum zweiten Mal hell.",
    fr: "Une demi-coupole surplombe le ravin. L’est s’éclaire une seconde fois.",
    zh: "半座穹顶悬在深谷上方。东方第二次亮了起来。",
    jp: "谷の上に半壊した丸屋根が張り出す。東の空が二度目の光に染まる。",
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
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
