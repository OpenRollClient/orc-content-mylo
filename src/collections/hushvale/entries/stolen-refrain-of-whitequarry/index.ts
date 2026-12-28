import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "188",
  name: {
    en: "Stolen Refrain of Whitequarry",
    es: "Estribillo robado de Canterablanca",
    de: "Gestohlener Kehrreim von Weißbruch",
    fr: "Refrain volé de Taille-Blanche",
    zh: "白石场的失窃副歌",
    jp: "白石切場の盗まれた旋律",
  },
  flavor: {
    en: "Chisel marks record the first ban on music. A stranger’s lips know the missing verse.",
    es: "Las marcas del cincel recuerdan la primera prohibición de la música. Unos labios ajenos conocen el verso perdido.",
    de: "Im Stein steht noch das erste Musikverbot. Fremde Lippen kennen den verlorenen Vers.",
    fr: "Le premier édit contre la musique reste gravé dans la pierre. Des lèvres inconnues connaissent le vers perdu.",
    zh: "第一道禁乐令还刻在石上。陌生人的双唇记得那句失落的歌词。",
    jp: "最初の音楽禁止令が今も岩に刻まれている。見知らぬ人の唇が、消えた一節を覚えている。",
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
          amount: 2,
        },
        {
          kind: "mill-opponent",
          amount: 5,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
