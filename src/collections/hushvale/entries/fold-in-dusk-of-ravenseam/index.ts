import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "109",
  name: {
    en: "Fold in Dusk of Ravenseam",
    es: "Pliegue del crepúsculo de Costura del Cuervo",
    de: "Falte im Zwielicht von Rabensaum",
    fr: "Pli du crépuscule de Fil-de-Corbeau",
    zh: "鸦羽坊的暮色褶痕",
    jp: "烏縫町の夕闇のひだ",
  },
  flavor: {
    en: "The tailors sew tunes into coat linings. A crease in the sky hides a sliver of noon.",
    es: "Los sastres cosen melodías en los forros de los abrigos. Un pliegue del cielo oculta una pizca de mediodía.",
    de: "Die Schneider nähen Melodien ins Mantelfutter. Eine Himmelsfalte verbirgt einen Streifen Mittag.",
    fr: "Les tailleurs cousent des airs dans les doublures des manteaux. Un pli du ciel cache une parcelle de midi.",
    zh: "裁缝把曲调缝进大衣的里子。天幕的褶皱里藏着一线正午。",
    jp: "仕立屋は外套の裏地に旋律を縫い込む。空のひだに真昼のひとかけらが隠れている。",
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
          restrictedKindFlags: ["Talisman"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
