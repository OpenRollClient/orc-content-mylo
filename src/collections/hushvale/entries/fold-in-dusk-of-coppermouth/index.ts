import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "141",
  name: {
    en: "Fold in Dusk of Coppermouth",
    es: "Pliegue del crepúsculo de Bocacobre",
    de: "Falte im Zwielicht von Kupferschlund",
    fr: "Pli du crépuscule de Gueule-de-Cuivre",
    zh: "赤铜窟的暮色褶痕",
    jp: "赤銅洞の夕闇のひだ",
  },
  flavor: {
    en: "Miners tap their news through the rock. A crease in the sky hides a sliver of noon.",
    es: "Los mineros se pasan noticias a golpes en la roca. Un pliegue del cielo oculta una pizca de mediodía.",
    de: "Die Bergleute klopfen Nachrichten durchs Gestein. Eine Himmelsfalte verbirgt einen Streifen Mittag.",
    fr: "Les mineurs transmettent les nouvelles en frappant la roche. Un pli du ciel cache une parcelle de midi.",
    zh: "矿工敲着岩壁传消息。天幕的褶皱里藏着一线正午。",
    jp: "鉱夫は岩を叩いて便りを送る。空のひだに真昼のひとかけらが隠れている。",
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
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
