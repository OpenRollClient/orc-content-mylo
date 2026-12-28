import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "173",
  name: {
    en: "Fold in Dusk of Bellrest",
    es: "Pliegue del crepúsculo de Campanadormida",
    de: "Falte im Zwielicht von Glockenruh",
    fr: "Pli du crépuscule de Cloche-Dormante",
    zh: "眠钟寺的暮色褶痕",
    jp: "眠り鐘の夕闇のひだ",
  },
  flavor: {
    en: "The monks buried the clappers in spring. A crease in the sky hides a sliver of noon.",
    es: "Los monjes enterraron los badajos en primavera. Un pliegue del cielo oculta una pizca de mediodía.",
    de: "Im Frühling begruben die Mönche die Klöppel. Eine Himmelsfalte verbirgt einen Streifen Mittag.",
    fr: "Au printemps, les moines ont enterré les battants des cloches. Un pli du ciel cache une parcelle de midi.",
    zh: "僧人们在春天埋了钟舌。天幕的褶皱里藏着一线正午。",
    jp: "春、僧たちは鐘の舌を土に埋めた。空のひだに真昼のひとかけらが隠れている。",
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
  cost: 3,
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
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
