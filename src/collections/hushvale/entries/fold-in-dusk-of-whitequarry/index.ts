import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "189",
  name: {
    en: "Fold in Dusk of Whitequarry",
    es: "Pliegue del crepúsculo de Canterablanca",
    de: "Falte im Zwielicht von Weißbruch",
    fr: "Pli du crépuscule de Taille-Blanche",
    zh: "白石场的暮色褶痕",
    jp: "白石切場の夕闇のひだ",
  },
  flavor: {
    en: "Chisel marks record the first ban on music. A crease in the sky hides a sliver of noon.",
    es: "Las marcas del cincel recuerdan la primera prohibición de la música. Un pliegue del cielo oculta una pizca de mediodía.",
    de: "Im Stein steht noch das erste Musikverbot. Eine Himmelsfalte verbirgt einen Streifen Mittag.",
    fr: "Le premier édit contre la musique reste gravé dans la pierre. Un pli du ciel cache une parcelle de midi.",
    zh: "第一道禁乐令还刻在石上。天幕的褶皱里藏着一线正午。",
    jp: "最初の音楽禁止令が今も岩に刻まれている。空のひだに真昼のひとかけらが隠れている。",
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
