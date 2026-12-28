import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "013",
  name: {
    en: "Fold in Dusk of Crookspire",
    es: "Pliegue del crepúsculo de Picotorcido",
    de: "Falte im Zwielicht von Krummspitz",
    fr: "Pli du crépuscule de Pic-Courbe",
    zh: "曲峰塔的暮色褶痕",
    jp: "曲がり峰の夕闇のひだ",
  },
  flavor: {
    en: "The tower leans in to listen. A crease in the sky hides a sliver of noon.",
    es: "La torre se inclina para escuchar. Un pliegue del cielo oculta una pizca de mediodía.",
    de: "Der Turm neigt sich, um zu lauschen. Eine Himmelsfalte verbirgt einen Streifen Mittag.",
    fr: "La tour se penche pour écouter. Un pli du ciel cache une parcelle de midi.",
    zh: "高塔侧身倾听。天幕的褶皱里藏着一线正午。",
    jp: "塔は耳を澄ませて身を傾ける。空のひだに真昼のひとかけらが隠れている。",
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
          amount: 2,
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
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
