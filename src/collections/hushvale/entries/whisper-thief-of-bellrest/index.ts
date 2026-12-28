import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "163",
  name: {
    en: "Whisper Thief of Bellrest",
    es: "Ladrón de susurros de Campanadormida",
    de: "Flüsterdieb von Glockenruh",
    fr: "Voleur de murmures de Cloche-Dormante",
    zh: "眠钟寺的窃语贼",
    jp: "眠り鐘の囁き泥棒",
  },
  flavor: {
    en: "The monks buried the clappers in spring. He keeps the best secrets under his tongue.",
    es: "Los monjes enterraron los badajos en primavera. Guarda los mejores secretos bajo la lengua.",
    de: "Im Frühling begruben die Mönche die Klöppel. Die besten Geheimnisse verwahrt er unter der Zunge.",
    fr: "Au printemps, les moines ont enterré les battants des cloches. Il garde les meilleurs secrets sous la langue.",
    zh: "僧人们在春天埋了钟舌。他把最好的秘密藏在舌下。",
    jp: "春、僧たちは鐘の舌を土に埋めた。とびきりの秘密は舌の下に隠してある。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "shadow",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 1,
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
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "mill", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
