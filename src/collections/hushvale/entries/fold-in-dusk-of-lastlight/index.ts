import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "093",
  name: {
    en: "Fold in Dusk of Lastlight",
    es: "Pliegue del crepúsculo de Luz Postrera",
    de: "Falte im Zwielicht von Spätlicht",
    fr: "Pli du crépuscule de Clairsoir",
    zh: "余照台的暮色褶痕",
    jp: "残照台の夕闇のひだ",
  },
  flavor: {
    en: "The last sun lingers on a single roof. A crease in the sky hides a sliver of noon.",
    es: "El último rayo se demora en un solo tejado. Un pliegue del cielo oculta una pizca de mediodía.",
    de: "Ein letzter Sonnenstrahl verweilt auf einem einzigen Dach. Eine Himmelsfalte verbirgt einen Streifen Mittag.",
    fr: "Le dernier rayon s’attarde sur un seul toit. Un pli du ciel cache une parcelle de midi.",
    zh: "夕阳只留恋一处屋顶。天幕的褶皱里藏着一线正午。",
    jp: "夕日は一軒の屋根にだけ残る。空のひだに真昼のひとかけらが隠れている。",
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
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
