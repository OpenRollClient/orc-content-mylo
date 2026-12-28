import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "092",
  name: {
    en: "Falling Fire of Moonrift",
    es: "Fuego descendente de Grietaluna",
    de: "Fallendes Feuer von Mondspalt",
    fr: "Pluie de feu de Faille-Lune",
    zh: "月隙峡的坠火",
    jp: "月裂きの峡谷の降り注ぐ火",
  },
  flavor: {
    en: "Half a dome hangs over the ravine. The snow hisses under a copper sky.",
    es: "Media cúpula cuelga sobre el barranco. La nieve sisea bajo un cielo cobrizo.",
    de: "Eine halbe Kuppel hängt über der Schlucht. Unter kupfernem Himmel zischt der Schnee.",
    fr: "Une demi-coupole surplombe le ravin. La neige grésille sous un ciel cuivré.",
    zh: "半座穹顶悬在深谷上方。铜色的天空下，积雪嘶嘶作响。",
    jp: "谷の上に半壊した丸屋根が張り出す。銅色の空の下で雪が音を立てて溶ける。",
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
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "mill-opponent",
          amount: 5,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
