import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "012",
  name: {
    en: "Stolen Refrain of Crookspire",
    es: "Estribillo robado de Picotorcido",
    de: "Gestohlener Kehrreim von Krummspitz",
    fr: "Refrain volé de Pic-Courbe",
    zh: "曲峰塔的失窃副歌",
    jp: "曲がり峰の盗まれた旋律",
  },
  flavor: {
    en: "The tower leans in to listen. A stranger’s lips know the missing verse.",
    es: "La torre se inclina para escuchar. Unos labios ajenos conocen el verso perdido.",
    de: "Der Turm neigt sich, um zu lauschen. Fremde Lippen kennen den verlorenen Vers.",
    fr: "La tour se penche pour écouter. Des lèvres inconnues connaissent le vers perdu.",
    zh: "高塔侧身倾听。陌生人的双唇记得那句失落的歌词。",
    jp: "塔は耳を澄ませて身を傾ける。見知らぬ人の唇が、消えた一節を覚えている。",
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
          kind: "mill-opponent",
          amount: 4,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
