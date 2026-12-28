import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "140",
  name: {
    en: "Stolen Refrain of Coppermouth",
    es: "Estribillo robado de Bocacobre",
    de: "Gestohlener Kehrreim von Kupferschlund",
    fr: "Refrain volé de Gueule-de-Cuivre",
    zh: "赤铜窟的失窃副歌",
    jp: "赤銅洞の盗まれた旋律",
  },
  flavor: {
    en: "Miners tap their news through the rock. A stranger’s lips know the missing verse.",
    es: "Los mineros se pasan noticias a golpes en la roca. Unos labios ajenos conocen el verso perdido.",
    de: "Die Bergleute klopfen Nachrichten durchs Gestein. Fremde Lippen kennen den verlorenen Vers.",
    fr: "Les mineurs transmettent les nouvelles en frappant la roche. Des lèvres inconnues connaissent le vers perdu.",
    zh: "矿工敲着岩壁传消息。陌生人的双唇记得那句失落的歌词。",
    jp: "鉱夫は岩を叩いて便りを送る。見知らぬ人の唇が、消えた一節を覚えている。",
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
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 3,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
