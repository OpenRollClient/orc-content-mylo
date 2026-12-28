import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "208",
  name: {
    en: "Shrouded Bell of Thorncourt",
    es: "Campana velada de Patio de Zarzas",
    de: "Verhüllte Glocke von Dornhof",
    fr: "Cloche voilée de Cour-des-Ronces",
    zh: "荆棘庭的覆毡钟",
    jp: "茨の庭のフェルト包みの鐘",
  },
  flavor: {
    en: "The judges fine the thrushes every dawn. A hundred hands have worn the felt thin.",
    es: "Los jueces multan a los zorzales cada amanecer. Cien manos han gastado el fieltro.",
    de: "Jeden Morgen verhängen die Richter Geldstrafen gegen die Drosseln. Hundert Hände haben den Filz dünn gerieben.",
    fr: "Chaque matin, les juges mettent les grives à l’amende. Cent mains ont usé le feutre.",
    zh: "每天清晨，法官都给画眉鸟开罚单。百双手把毛毡摸薄了。",
    jp: "毎朝、裁判官はツグミに罰金を科す。百人の手に撫でられ、フェルトは薄くなった。",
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
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
