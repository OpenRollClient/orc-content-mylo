import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "101",
  name: {
    en: "Tide Scribe of Saltvault",
    es: "Escriba de mareas de Bóvedasal",
    de: "Gezeitenschreiber von Salzgewölbe",
    fr: "Scribe des marées de Voûte-Saline",
    zh: "盐窖的记潮师",
    jp: "塩の蔵の潮の書記",
  },
  flavor: {
    en: "Names bloom in salt on the walls. The ink dries only at sea.",
    es: "Brotan nombres de sal en los muros. La tinta solo se seca en alta mar.",
    de: "An den Wänden blühen Namen aus Salz. Die Tinte trocknet nur auf See.",
    fr: "Des noms de sel fleurissent sur les murs. L’encre ne sèche qu’en mer.",
    zh: "盐花在墙上结成一个个名字。墨迹只在海上才会干。",
    jp: "壁に塩が浮き、人の名を描く。墨が乾くのは海の上だけだ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
