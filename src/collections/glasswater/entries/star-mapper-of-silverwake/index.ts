import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "040",
  name: {
    en: "Star Mapper of Silverwake",
    es: "Cartógrafa estelar de Surcoplata",
    de: "Sternenkartografin von Silberwasser",
    fr: "Cartographe céleste de Sillage-d’Argent",
    zh: "银波湾的星图师",
    jp: "銀波の入江の星図描き",
  },
  flavor: {
    en: "Oars write silver across the dark. The stars below are older.",
    es: "Los remos trazan plata en la oscuridad. Las estrellas de abajo son más antiguas.",
    de: "Ruder zeichnen Silber ins Dunkel. Die Sterne in der Tiefe sind älter.",
    fr: "Les rames tracent des traits d’argent dans le noir. Les étoiles d’en bas sont plus anciennes.",
    zh: "船桨在夜色里划出银痕。水下的星辰更为古老。",
    jp: "櫂が闇に銀の筋を引く。水底の星のほうが古い。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: [],
  force: 4,
  rarity: "courtier",
  kind: "ally",
  cost: 5,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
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
  abilityFamilies: ["draw", "modify-force"],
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
