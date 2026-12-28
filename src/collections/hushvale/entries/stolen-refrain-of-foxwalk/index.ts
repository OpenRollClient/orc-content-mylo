import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "156",
  name: {
    en: "Stolen Refrain of Foxwalk",
    es: "Estribillo robado de Senda del Zorro",
    de: "Gestohlener Kehrreim von Fuchssteg",
    fr: "Refrain volé de Passe-Renard",
    zh: "狐栈道的失窃副歌",
    jp: "狐の渡りの盗まれた旋律",
  },
  flavor: {
    en: "One loose plank betrays every footstep. A stranger’s lips know the missing verse.",
    es: "Una tabla suelta delata cada paso. Unos labios ajenos conocen el verso perdido.",
    de: "Eine lose Planke verrät jeden Schritt. Fremde Lippen kennen den verlorenen Vers.",
    fr: "Une planche mal fixée trahit chaque pas. Des lèvres inconnues connaissent le vers perdu.",
    zh: "一块松动的木板让每一步都无所遁形。陌生人的双唇记得那句失落的歌词。",
    jp: "緩んだ板が一歩ごとに鳴る。見知らぬ人の唇が、消えた一節を覚えている。",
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
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
