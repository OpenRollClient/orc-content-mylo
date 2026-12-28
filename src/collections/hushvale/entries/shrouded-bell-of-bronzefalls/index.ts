import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "080",
  name: {
    en: "Shrouded Bell of Bronzefalls",
    es: "Campana velada de Salto de Bronce",
    de: "Verhüllte Glocke von Bronzefall",
    fr: "Cloche voilée de Saut de Bronze",
    zh: "鸣铜瀑的覆毡钟",
    jp: "鳴金滝のフェルト包みの鐘",
  },
  flavor: {
    en: "The waterfall covers a hundred songs. A hundred hands have worn the felt thin.",
    es: "La cascada disimula cien canciones. Cien manos han gastado el fieltro.",
    de: "Der Wasserfall übertönt hundert Lieder. Hundert Hände haben den Filz dünn gerieben.",
    fr: "La cascade couvre cent chansons. Cent mains ont usé le feutre.",
    zh: "瀑声掩住百首歌。百双手把毛毡摸薄了。",
    jp: "滝音が百の歌をかき消す。百人の手に撫でられ、フェルトは薄くなった。",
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
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
    {
      trigger: "activate",
      goldCost: 1,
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
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "mill", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
