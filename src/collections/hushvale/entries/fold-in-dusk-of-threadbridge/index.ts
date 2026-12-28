import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "221",
  name: {
    en: "Fold in Dusk of Threadbridge",
    es: "Pliegue del crepúsculo de Puente de Hilo",
    de: "Falte im Zwielicht von Fadenbrück",
    fr: "Pli du crépuscule de Pont-de-Fil",
    zh: "一丝桥的暮色褶痕",
    jp: "糸橋の夕闇のひだ",
  },
  flavor: {
    en: "The ropes hum above a mile of mist. A crease in the sky hides a sliver of noon.",
    es: "Las cuerdas zumban sobre un abismo de niebla. Un pliegue del cielo oculta una pizca de mediodía.",
    de: "Über dem Nebelabgrund summen die Seile. Eine Himmelsfalte verbirgt einen Streifen Mittag.",
    fr: "Les cordes vibrent au-dessus d’un gouffre de brume. Un pli du ciel cache une parcelle de midi.",
    zh: "绳索在万丈雾海上嗡鸣。天幕的褶皱里藏着一线正午。",
    jp: "深い霧の谷に吊り縄の唸りが響く。空のひだに真昼のひとかけらが隠れている。",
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
          restrictedKindFlags: ["Totem"],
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
