import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "165",
  name: {
    en: "Tune Smuggler of Bellrest",
    es: "Contrabandista de melodías de Campanadormida",
    de: "Melodienschmuggler von Glockenruh",
    fr: "Contrebandier de mélodies de Cloche-Dormante",
    zh: "眠钟寺的贩曲客",
    jp: "眠り鐘の旋律の密売人",
  },
  flavor: {
    en: "The monks buried the clappers in spring. He slips a waltz past the gates in a cough.",
    es: "Los monjes enterraron los badajos en primavera. Esconde un vals en una tos para cruzar la puerta.",
    de: "Im Frühling begruben die Mönche die Klöppel. Mit einem Husten schmuggelt er einen Walzer durchs Tor.",
    fr: "Au printemps, les moines ont enterré les battants des cloches. Il cache une valse dans une quinte de toux pour franchir la porte.",
    zh: "僧人们在春天埋了钟舌。他咳嗽一声，把一支圆舞曲夹带进城。",
    jp: "春、僧たちは鐘の舌を土に埋めた。咳にワルツを忍ばせて門をくぐる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "challenger",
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
