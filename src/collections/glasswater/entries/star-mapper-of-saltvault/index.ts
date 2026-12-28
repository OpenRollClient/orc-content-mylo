import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "104",
  name: {
    en: "Star Mapper of Saltvault",
    es: "Cartógrafa estelar de Bóvedasal",
    de: "Sternenkartografin von Salzgewölbe",
    fr: "Cartographe céleste de Voûte-Saline",
    zh: "盐窖的星图师",
    jp: "塩の蔵の星図描き",
  },
  flavor: {
    en: "Names bloom in salt on the walls. The stars below are older.",
    es: "Brotan nombres de sal en los muros. Las estrellas de abajo son más antiguas.",
    de: "An den Wänden blühen Namen aus Salz. Die Sterne in der Tiefe sind älter.",
    fr: "Des noms de sel fleurissent sur les murs. Les étoiles d’en bas sont plus anciennes.",
    zh: "盐花在墙上结成一个个名字。水下的星辰更为古老。",
    jp: "壁に塩が浮き、人の名を描く。水底の星のほうが古い。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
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
