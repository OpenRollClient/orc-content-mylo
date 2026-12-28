import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "205",
  name: {
    en: "Fold in Dusk of Thorncourt",
    es: "Pliegue del crepúsculo de Patio de Zarzas",
    de: "Falte im Zwielicht von Dornhof",
    fr: "Pli du crépuscule de Cour-des-Ronces",
    zh: "荆棘庭的暮色褶痕",
    jp: "茨の庭の夕闇のひだ",
  },
  flavor: {
    en: "The judges fine the thrushes every dawn. A crease in the sky hides a sliver of noon.",
    es: "Los jueces multan a los zorzales cada amanecer. Un pliegue del cielo oculta una pizca de mediodía.",
    de: "Jeden Morgen verhängen die Richter Geldstrafen gegen die Drosseln. Eine Himmelsfalte verbirgt einen Streifen Mittag.",
    fr: "Chaque matin, les juges mettent les grives à l’amende. Un pli du ciel cache une parcelle de midi.",
    zh: "每天清晨，法官都给画眉鸟开罚单。天幕的褶皱里藏着一线正午。",
    jp: "毎朝、裁判官はツグミに罰金を科す。空のひだに真昼のひとかけらが隠れている。",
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
          amount: 1,
        },
        {
          kind: "draw",
          amount: 3,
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
