import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "149",
  name: {
    en: "Tune Smuggler of Foxwalk",
    es: "Contrabandista de melodías de Senda del Zorro",
    de: "Melodienschmuggler von Fuchssteg",
    fr: "Contrebandier de mélodies de Passe-Renard",
    zh: "狐栈道的贩曲客",
    jp: "狐の渡りの旋律の密売人",
  },
  flavor: {
    en: "One loose plank betrays every footstep. He slips a waltz past the gates in a cough.",
    es: "Una tabla suelta delata cada paso. Esconde un vals en una tos para cruzar la puerta.",
    de: "Eine lose Planke verrät jeden Schritt. Mit einem Husten schmuggelt er einen Walzer durchs Tor.",
    fr: "Une planche mal fixée trahit chaque pas. Il cache une valse dans une quinte de toux pour franchir la porte.",
    zh: "一块松动的木板让每一步都无所遁形。他咳嗽一声，把一支圆舞曲夹带进城。",
    jp: "緩んだ板が一歩ごとに鳴る。咳にワルツを忍ばせて門をくぐる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: [],
  force: 3,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
