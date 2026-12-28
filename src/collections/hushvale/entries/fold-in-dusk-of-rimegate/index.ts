import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "061",
  name: {
    en: "Fold in Dusk of Rimegate",
    es: "Pliegue del crepúsculo de Puerta de Escarcha",
    de: "Falte im Zwielicht von Reiftor",
    fr: "Pli du crépuscule de Porte-Givre",
    zh: "霜关的暮色褶痕",
    jp: "霜ヶ関の夕闇のひだ",
  },
  flavor: {
    en: "Frost seals the pass before sundown. A crease in the sky hides a sliver of noon.",
    es: "La escarcha sella el paso antes del ocaso. Un pliegue del cielo oculta una pizca de mediodía.",
    de: "Noch vor Sonnenuntergang versiegelt Reif den Pass. Eine Himmelsfalte verbirgt einen Streifen Mittag.",
    fr: "Le givre scelle le col avant le couchant. Un pli du ciel cache une parcelle de midi.",
    zh: "天未黑，霜已封关。天幕的褶皱里藏着一线正午。",
    jp: "日暮れを待たず、霜が峠を閉ざす。空のひだに真昼のひとかけらが隠れている。",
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
          restrictedKindFlags: ["Weapon"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
