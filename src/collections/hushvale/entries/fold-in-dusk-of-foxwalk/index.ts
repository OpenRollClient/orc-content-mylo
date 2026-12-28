import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "157",
  name: {
    en: "Fold in Dusk of Foxwalk",
    es: "Pliegue del crepúsculo de Senda del Zorro",
    de: "Falte im Zwielicht von Fuchssteg",
    fr: "Pli du crépuscule de Passe-Renard",
    zh: "狐栈道的暮色褶痕",
    jp: "狐の渡りの夕闇のひだ",
  },
  flavor: {
    en: "One loose plank betrays every footstep. A crease in the sky hides a sliver of noon.",
    es: "Una tabla suelta delata cada paso. Un pliegue del cielo oculta una pizca de mediodía.",
    de: "Eine lose Planke verrät jeden Schritt. Eine Himmelsfalte verbirgt einen Streifen Mittag.",
    fr: "Une planche mal fixée trahit chaque pas. Un pli du ciel cache une parcelle de midi.",
    zh: "一块松动的木板让每一步都无所遁形。天幕的褶皱里藏着一线正午。",
    jp: "緩んだ板が一歩ごとに鳴る。空のひだに真昼のひとかけらが隠れている。",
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
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
