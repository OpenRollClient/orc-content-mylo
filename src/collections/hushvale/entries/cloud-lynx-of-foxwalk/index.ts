import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "153",
  name: {
    en: "Cloud Lynx of Foxwalk",
    es: "Lince nuboso de Senda del Zorro",
    de: "Wolkenluchs von Fuchssteg",
    fr: "Lynx nébuleux de Passe-Renard",
    zh: "狐栈道的云猞猁",
    jp: "狐の渡りの雲山猫",
  },
  flavor: {
    en: "One loose plank betrays every footstep. Its whiskers catch the first snow.",
    es: "Una tabla suelta delata cada paso. Sus bigotes atrapan la primera nieve.",
    de: "Eine lose Planke verrät jeden Schritt. Der erste Schnee bleibt an seinen Schnurrhaaren hängen.",
    fr: "Une planche mal fixée trahit chaque pas. Ses moustaches retiennent les premiers flocons.",
    zh: "一块松动的木板让每一步都无所遁形。初雪挂在它的胡须上。",
    jp: "緩んだ板が一歩ごとに鳴る。初雪はそのひげに降り積もる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "challenger",
  printedKeywords: ["Unblockable"],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 5,
  behavior: [
    {
      trigger: "damage-to-castle",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
