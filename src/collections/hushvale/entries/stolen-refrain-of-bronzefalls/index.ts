import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "076",
  name: {
    en: "Stolen Refrain of Bronzefalls",
    es: "Estribillo robado de Salto de Bronce",
    de: "Gestohlener Kehrreim von Bronzefall",
    fr: "Refrain volé de Saut de Bronze",
    zh: "鸣铜瀑的失窃副歌",
    jp: "鳴金滝の盗まれた旋律",
  },
  flavor: {
    en: "The waterfall covers a hundred songs. A stranger’s lips know the missing verse.",
    es: "La cascada disimula cien canciones. Unos labios ajenos conocen el verso perdido.",
    de: "Der Wasserfall übertönt hundert Lieder. Fremde Lippen kennen den verlorenen Vers.",
    fr: "La cascade couvre cent chansons. Des lèvres inconnues connaissent le vers perdu.",
    zh: "瀑声掩住百首歌。陌生人的双唇记得那句失落的歌词。",
    jp: "滝音が百の歌をかき消す。見知らぬ人の唇が、消えた一節を覚えている。",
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
          kind: "mill-self",
          amount: 2,
        },
        {
          kind: "mill-opponent",
          amount: 4,
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
