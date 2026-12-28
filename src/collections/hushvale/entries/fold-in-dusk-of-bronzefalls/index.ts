import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "077",
  name: {
    en: "Fold in Dusk of Bronzefalls",
    es: "Pliegue del crepúsculo de Salto de Bronce",
    de: "Falte im Zwielicht von Bronzefall",
    fr: "Pli du crépuscule de Saut de Bronze",
    zh: "鸣铜瀑的暮色褶痕",
    jp: "鳴金滝の夕闇のひだ",
  },
  flavor: {
    en: "The waterfall covers a hundred songs. A crease in the sky hides a sliver of noon.",
    es: "La cascada disimula cien canciones. Un pliegue del cielo oculta una pizca de mediodía.",
    de: "Der Wasserfall übertönt hundert Lieder. Eine Himmelsfalte verbirgt einen Streifen Mittag.",
    fr: "La cascade couvre cent chansons. Un pli du ciel cache une parcelle de midi.",
    zh: "瀑声掩住百首歌。天幕的褶皱里藏着一线正午。",
    jp: "滝音が百の歌をかき消す。空のひだに真昼のひとかけらが隠れている。",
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
          amount: 1,
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
