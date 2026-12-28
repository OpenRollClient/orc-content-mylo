import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "091",
  name: {
    en: "Midnight Omen of Moonrift",
    es: "Presagio de medianoche de Grietaluna",
    de: "Mitternachtsomen von Mondspalt",
    fr: "Présage de minuit de Faille-Lune",
    zh: "月隙峡的午夜预兆",
    jp: "月裂きの峡谷の真夜中の予兆",
  },
  flavor: {
    en: "Half a dome hangs over the ravine. Three bells ring beneath the earth.",
    es: "Media cúpula cuelga sobre el barranco. Tres campanas suenan bajo tierra.",
    de: "Eine halbe Kuppel hängt über der Schlucht. Drei Glocken läuten unter der Erde.",
    fr: "Une demi-coupole surplombe le ravin. Trois cloches sonnent sous terre.",
    zh: "半座穹顶悬在深谷上方。地下响起三口钟的鸣声。",
    jp: "谷の上に半壊した丸屋根が張り出す。地の底で三つの鐘が鳴る。",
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
          amount: 2,
        },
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
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
