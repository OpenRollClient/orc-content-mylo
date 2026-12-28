import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "044",
  name: {
    en: "Stolen Refrain of Velvetstairs",
    es: "Estribillo robado de Gradas de Terciopelo",
    de: "Gestohlener Kehrreim von Samtstiege",
    fr: "Refrain volé de Marches de Velours",
    zh: "绒阶巷的失窃副歌",
    jp: "ビロード坂の盗まれた旋律",
  },
  flavor: {
    en: "Even the steps wear slippers here. A stranger’s lips know the missing verse.",
    es: "Aquí hasta los peldaños llevan pantuflas. Unos labios ajenos conocen el verso perdido.",
    de: "Hier tragen selbst die Stufen Pantoffeln. Fremde Lippen kennen den verlorenen Vers.",
    fr: "Ici, même les marches portent des chaussons. Des lèvres inconnues connaissent le vers perdu.",
    zh: "这里连台阶都穿着软底鞋。陌生人的双唇记得那句失落的歌词。",
    jp: "ここでは石段まで上履きを履く。見知らぬ人の唇が、消えた一節を覚えている。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 2,
        },
        {
          kind: "mill-opponent",
          amount: 5,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
