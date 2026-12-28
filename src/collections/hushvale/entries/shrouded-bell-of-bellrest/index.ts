import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "176",
  name: {
    en: "Shrouded Bell of Bellrest",
    es: "Campana velada de Campanadormida",
    de: "Verhüllte Glocke von Glockenruh",
    fr: "Cloche voilée de Cloche-Dormante",
    zh: "眠钟寺的覆毡钟",
    jp: "眠り鐘のフェルト包みの鐘",
  },
  flavor: {
    en: "The monks buried the clappers in spring. A hundred hands have worn the felt thin.",
    es: "Los monjes enterraron los badajos en primavera. Cien manos han gastado el fieltro.",
    de: "Im Frühling begruben die Mönche die Klöppel. Hundert Hände haben den Filz dünn gerieben.",
    fr: "Au printemps, les moines ont enterré les battants des cloches. Cent mains ont usé le feutre.",
    zh: "僧人们在春天埋了钟舌。百双手把毛毡摸薄了。",
    jp: "春、僧たちは鐘の舌を土に埋めた。百人の手に撫でられ、フェルトは薄くなった。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "totem",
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
      ],
    },
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
