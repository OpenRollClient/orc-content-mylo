import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "125",
  name: {
    en: "Fold in Dusk of Blackreed",
    es: "Pliegue del crepúsculo de Junconegro",
    de: "Falte im Zwielicht von Schwarzried",
    fr: "Pli du crépuscule de Roseau-Noir",
    zh: "墨苇滩的暮色褶痕",
    jp: "黒葦原の夕闇のひだ",
  },
  flavor: {
    en: "The wind still plays the outlawed flutes. A crease in the sky hides a sliver of noon.",
    es: "El viento aún toca las flautas prohibidas. Un pliegue del cielo oculta una pizca de mediodía.",
    de: "Der Wind spielt noch immer die verbotenen Flöten. Eine Himmelsfalte verbirgt einen Streifen Mittag.",
    fr: "Le vent joue encore des flûtes interdites. Un pli du ciel cache une parcelle de midi.",
    zh: "风还在吹那些被禁的笛子。天幕的褶皱里藏着一线正午。",
    jp: "風は今も禁じられた笛を吹く。空のひだに真昼のひとかけらが隠れている。",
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
