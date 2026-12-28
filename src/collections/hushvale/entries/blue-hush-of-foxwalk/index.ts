import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "155",
  name: {
    en: "Blue Hush of Foxwalk",
    es: "Silencio azul de Senda del Zorro",
    de: "Blaue Stille von Fuchssteg",
    fr: "Silence bleu de Passe-Renard",
    zh: "狐栈道的湛蓝静咒",
    jp: "狐の渡りの蒼き静寂",
  },
  flavor: {
    en: "One loose plank betrays every footstep. Silence pools like ink in an open palm.",
    es: "Una tabla suelta delata cada paso. El silencio se encharca como tinta en la palma abierta.",
    de: "Eine lose Planke verrät jeden Schritt. Wie Tinte sammelt sich Stille in der offenen Hand.",
    fr: "Une planche mal fixée trahit chaque pas. Le silence s’amasse comme de l’encre au creux de la main.",
    zh: "一块松动的木板让每一步都无所遁形。寂静如墨，积在摊开的掌心。",
    jp: "緩んだ板が一歩ごとに鳴る。開いた手のひらに静けさが墨のように溜まる。",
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
          kind: "draw",
          amount: 4,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
