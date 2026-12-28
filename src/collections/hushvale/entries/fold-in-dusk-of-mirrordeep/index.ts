import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "029",
  name: {
    en: "Fold in Dusk of Mirrordeep",
    es: "Pliegue del crepúsculo de Lagunahonda",
    de: "Falte im Zwielicht von Spiegelgrund",
    fr: "Pli du crépuscule de Lac-Miroir",
    zh: "镜底潭的暮色褶痕",
    jp: "鏡ヶ淵の夕闇のひだ",
  },
  flavor: {
    en: "The lake still reflects the old bell tower. A crease in the sky hides a sliver of noon.",
    es: "El lago aún refleja el antiguo campanario. Un pliegue del cielo oculta una pizca de mediodía.",
    de: "Im See spiegelt sich noch der alte Glockenturm. Eine Himmelsfalte verbirgt einen Streifen Mittag.",
    fr: "Le lac reflète encore l’ancien clocher. Un pli du ciel cache une parcelle de midi.",
    zh: "湖里还映着旧钟楼。天幕的褶皱里藏着一线正午。",
    jp: "湖には今も昔の鐘楼が映る。空のひだに真昼のひとかけらが隠れている。",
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
          restrictedKindFlags: ["Totem"],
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
