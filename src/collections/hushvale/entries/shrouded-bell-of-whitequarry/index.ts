import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "192",
  name: {
    en: "Shrouded Bell of Whitequarry",
    es: "Campana velada de Canterablanca",
    de: "Verhüllte Glocke von Weißbruch",
    fr: "Cloche voilée de Taille-Blanche",
    zh: "白石场的覆毡钟",
    jp: "白石切場のフェルト包みの鐘",
  },
  flavor: {
    en: "Chisel marks record the first ban on music. A hundred hands have worn the felt thin.",
    es: "Las marcas del cincel recuerdan la primera prohibición de la música. Cien manos han gastado el fieltro.",
    de: "Im Stein steht noch das erste Musikverbot. Hundert Hände haben den Filz dünn gerieben.",
    fr: "Le premier édit contre la musique reste gravé dans la pierre. Cent mains ont usé le feutre.",
    zh: "第一道禁乐令还刻在石上。百双手把毛毡摸薄了。",
    jp: "最初の音楽禁止令が今も岩に刻まれている。百人の手に撫でられ、フェルトは薄くなった。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "totem",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
