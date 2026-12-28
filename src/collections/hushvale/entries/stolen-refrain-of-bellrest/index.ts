import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "172",
  name: {
    en: "Stolen Refrain of Bellrest",
    es: "Estribillo robado de Campanadormida",
    de: "Gestohlener Kehrreim von Glockenruh",
    fr: "Refrain volé de Cloche-Dormante",
    zh: "眠钟寺的失窃副歌",
    jp: "眠り鐘の盗まれた旋律",
  },
  flavor: {
    en: "The monks buried the clappers in spring. A stranger’s lips know the missing verse.",
    es: "Los monjes enterraron los badajos en primavera. Unos labios ajenos conocen el verso perdido.",
    de: "Im Frühling begruben die Mönche die Klöppel. Fremde Lippen kennen den verlorenen Vers.",
    fr: "Au printemps, les moines ont enterré les battants des cloches. Des lèvres inconnues connaissent le vers perdu.",
    zh: "僧人们在春天埋了钟舌。陌生人的双唇记得那句失落的歌词。",
    jp: "春、僧たちは鐘の舌を土に埋めた。見知らぬ人の唇が、消えた一節を覚えている。",
  },
  source: {
    collection: "hushvale",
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
          kind: "mill-opponent",
          amount: 4,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
