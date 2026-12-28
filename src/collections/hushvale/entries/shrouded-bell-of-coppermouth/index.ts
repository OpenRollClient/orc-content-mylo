import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "144",
  name: {
    en: "Shrouded Bell of Coppermouth",
    es: "Campana velada de Bocacobre",
    de: "Verhüllte Glocke von Kupferschlund",
    fr: "Cloche voilée de Gueule-de-Cuivre",
    zh: "赤铜窟的覆毡钟",
    jp: "赤銅洞のフェルト包みの鐘",
  },
  flavor: {
    en: "Miners tap their news through the rock. A hundred hands have worn the felt thin.",
    es: "Los mineros se pasan noticias a golpes en la roca. Cien manos han gastado el fieltro.",
    de: "Die Bergleute klopfen Nachrichten durchs Gestein. Hundert Hände haben den Filz dünn gerieben.",
    fr: "Les mineurs transmettent les nouvelles en frappant la roche. Cent mains ont usé le feutre.",
    zh: "矿工敲着岩壁传消息。百双手把毛毡摸薄了。",
    jp: "鉱夫は岩を叩いて便りを送る。百人の手に撫でられ、フェルトは薄くなった。",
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
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
