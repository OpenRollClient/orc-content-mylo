import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "204",
  name: {
    en: "Stolen Refrain of Thorncourt",
    es: "Estribillo robado de Patio de Zarzas",
    de: "Gestohlener Kehrreim von Dornhof",
    fr: "Refrain volé de Cour-des-Ronces",
    zh: "荆棘庭的失窃副歌",
    jp: "茨の庭の盗まれた旋律",
  },
  flavor: {
    en: "The judges fine the thrushes every dawn. A stranger’s lips know the missing verse.",
    es: "Los jueces multan a los zorzales cada amanecer. Unos labios ajenos conocen el verso perdido.",
    de: "Jeden Morgen verhängen die Richter Geldstrafen gegen die Drosseln. Fremde Lippen kennen den verlorenen Vers.",
    fr: "Chaque matin, les juges mettent les grives à l’amende. Des lèvres inconnues connaissent le vers perdu.",
    zh: "每天清晨，法官都给画眉鸟开罚单。陌生人的双唇记得那句失落的歌词。",
    jp: "毎朝、裁判官はツグミに罰金を科す。見知らぬ人の唇が、消えた一節を覚えている。",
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
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
