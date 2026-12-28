import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "072",
  name: {
    en: "Star Mapper of Tideglass",
    es: "Cartógrafa estelar de Mareavidrio",
    de: "Sternenkartografin von Flutglas",
    fr: "Cartographe céleste de Verremarée",
    zh: "潮镜台的星图师",
    jp: "潮鏡台の星図描き",
  },
  flavor: {
    en: "Each tide uncovers another mirror. The stars below are older.",
    es: "Cada marea descubre otro espejo. Las estrellas de abajo son más antiguas.",
    de: "Jede Flut legt einen weiteren Spiegel frei. Die Sterne in der Tiefe sind älter.",
    fr: "Chaque marée découvre un autre miroir. Les étoiles d’en bas sont plus anciennes.",
    zh: "每次潮来，又有一面镜子显露。水下的星辰更为古老。",
    jp: "潮が動くたび、また一枚の鏡が現れる。水底の星のほうが古い。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 4,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["generate-resource", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-if-alone",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
