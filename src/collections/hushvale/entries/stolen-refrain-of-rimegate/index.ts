import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "060",
  name: {
    en: "Stolen Refrain of Rimegate",
    es: "Estribillo robado de Puerta de Escarcha",
    de: "Gestohlener Kehrreim von Reiftor",
    fr: "Refrain volé de Porte-Givre",
    zh: "霜关的失窃副歌",
    jp: "霜ヶ関の盗まれた旋律",
  },
  flavor: {
    en: "Frost seals the pass before sundown. A stranger’s lips know the missing verse.",
    es: "La escarcha sella el paso antes del ocaso. Unos labios ajenos conocen el verso perdido.",
    de: "Noch vor Sonnenuntergang versiegelt Reif den Pass. Fremde Lippen kennen den verlorenen Vers.",
    fr: "Le givre scelle le col avant le couchant. Des lèvres inconnues connaissent le vers perdu.",
    zh: "天未黑，霜已封关。陌生人的双唇记得那句失落的歌词。",
    jp: "日暮れを待たず、霜が峠を閉ざす。見知らぬ人の唇が、消えた一節を覚えている。",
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
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
