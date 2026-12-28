import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "085",
  name: {
    en: "Comet Hound of Moonrift",
    es: "Sabueso de cometas de Grietaluna",
    de: "Kometenhund von Mondspalt",
    fr: "Limier des comètes de Faille-Lune",
    zh: "月隙峡的追彗犬",
    jp: "月裂きの峡谷の彗星猟犬",
  },
  flavor: {
    en: "Half a dome hangs over the ravine. Its nose follows a trail of iron.",
    es: "Media cúpula cuelga sobre el barranco. Su olfato sigue un rastro de hierro.",
    de: "Eine halbe Kuppel hängt über der Schlucht. Seine Nase folgt einer Spur von Eisen.",
    fr: "Une demi-coupole surplombe le ravin. Son flair le guide sur une piste de fer.",
    zh: "半座穹顶悬在深谷上方。它循着铁腥味一路追踪。",
    jp: "谷の上に半壊した丸屋根が張り出す。鉄の匂いを追って走る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "eternal",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
