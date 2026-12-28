import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "032",
  name: {
    en: "Shrouded Bell of Mirrordeep",
    es: "Campana velada de Lagunahonda",
    de: "Verhüllte Glocke von Spiegelgrund",
    fr: "Cloche voilée de Lac-Miroir",
    zh: "镜底潭的覆毡钟",
    jp: "鏡ヶ淵のフェルト包みの鐘",
  },
  flavor: {
    en: "The lake still reflects the old bell tower. A hundred hands have worn the felt thin.",
    es: "El lago aún refleja el antiguo campanario. Cien manos han gastado el fieltro.",
    de: "Im See spiegelt sich noch der alte Glockenturm. Hundert Hände haben den Filz dünn gerieben.",
    fr: "Le lac reflète encore l’ancien clocher. Cent mains ont usé le feutre.",
    zh: "湖里还映着旧钟楼。百双手把毛毡摸薄了。",
    jp: "湖には今も昔の鐘楼が映る。百人の手に撫でられ、フェルトは薄くなった。",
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
      ],
    },
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["mill", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
