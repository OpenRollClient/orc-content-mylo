import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "160",
  name: {
    en: "Shrouded Bell of Foxwalk",
    es: "Campana velada de Senda del Zorro",
    de: "Verhüllte Glocke von Fuchssteg",
    fr: "Cloche voilée de Passe-Renard",
    zh: "狐栈道的覆毡钟",
    jp: "狐の渡りのフェルト包みの鐘",
  },
  flavor: {
    en: "One loose plank betrays every footstep. A hundred hands have worn the felt thin.",
    es: "Una tabla suelta delata cada paso. Cien manos han gastado el fieltro.",
    de: "Eine lose Planke verrät jeden Schritt. Hundert Hände haben den Filz dünn gerieben.",
    fr: "Une planche mal fixée trahit chaque pas. Cent mains ont usé le feutre.",
    zh: "一块松动的木板让每一步都无所遁形。百双手把毛毡摸薄了。",
    jp: "緩んだ板が一歩ごとに鳴る。百人の手に撫でられ、フェルトは薄くなった。",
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
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "draw",
          amount: 3,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["mill", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
