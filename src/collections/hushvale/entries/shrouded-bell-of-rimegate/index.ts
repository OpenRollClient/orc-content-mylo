import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "064",
  name: {
    en: "Shrouded Bell of Rimegate",
    es: "Campana velada de Puerta de Escarcha",
    de: "Verhüllte Glocke von Reiftor",
    fr: "Cloche voilée de Porte-Givre",
    zh: "霜关的覆毡钟",
    jp: "霜ヶ関のフェルト包みの鐘",
  },
  flavor: {
    en: "Frost seals the pass before sundown. A hundred hands have worn the felt thin.",
    es: "La escarcha sella el paso antes del ocaso. Cien manos han gastado el fieltro.",
    de: "Noch vor Sonnenuntergang versiegelt Reif den Pass. Hundert Hände haben den Filz dünn gerieben.",
    fr: "Le givre scelle le col avant le couchant. Cent mains ont usé le feutre.",
    zh: "天未黑，霜已封关。百双手把毛毡摸薄了。",
    jp: "日暮れを待たず、霜が峠を閉ざす。百人の手に撫でられ、フェルトは薄くなった。",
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
          kind: "mill-opponent",
          amount: 3,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
