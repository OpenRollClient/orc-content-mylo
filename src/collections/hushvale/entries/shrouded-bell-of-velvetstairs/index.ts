import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "048",
  name: {
    en: "Shrouded Bell of Velvetstairs",
    es: "Campana velada de Gradas de Terciopelo",
    de: "Verhüllte Glocke von Samtstiege",
    fr: "Cloche voilée de Marches de Velours",
    zh: "绒阶巷的覆毡钟",
    jp: "ビロード坂のフェルト包みの鐘",
  },
  flavor: {
    en: "Even the steps wear slippers here. A hundred hands have worn the felt thin.",
    es: "Aquí hasta los peldaños llevan pantuflas. Cien manos han gastado el fieltro.",
    de: "Hier tragen selbst die Stufen Pantoffeln. Hundert Hände haben den Filz dünn gerieben.",
    fr: "Ici, même les marches portent des chaussons. Cent mains ont usé le feutre.",
    zh: "这里连台阶都穿着软底鞋。百双手把毛毡摸薄了。",
    jp: "ここでは石段まで上履きを履く。百人の手に撫でられ、フェルトは薄くなった。",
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
          kind: "mill-opponent",
          amount: 1,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
