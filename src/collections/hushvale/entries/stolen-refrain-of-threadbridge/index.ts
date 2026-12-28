import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "220",
  name: {
    en: "Stolen Refrain of Threadbridge",
    es: "Estribillo robado de Puente de Hilo",
    de: "Gestohlener Kehrreim von Fadenbrück",
    fr: "Refrain volé de Pont-de-Fil",
    zh: "一丝桥的失窃副歌",
    jp: "糸橋の盗まれた旋律",
  },
  flavor: {
    en: "The ropes hum above a mile of mist. A stranger’s lips know the missing verse.",
    es: "Las cuerdas zumban sobre un abismo de niebla. Unos labios ajenos conocen el verso perdido.",
    de: "Über dem Nebelabgrund summen die Seile. Fremde Lippen kennen den verlorenen Vers.",
    fr: "Les cordes vibrent au-dessus d’un gouffre de brume. Des lèvres inconnues connaissent le vers perdu.",
    zh: "绳索在万丈雾海上嗡鸣。陌生人的双唇记得那句失落的歌词。",
    jp: "深い霧の谷に吊り縄の唸りが響く。見知らぬ人の唇が、消えた一節を覚えている。",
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
  cost: 4,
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
          amount: 6,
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
